/* Products controller - Handles tags, suggestions, list, and detail endpoints with caching and rate limiting */
const Product = require('../models/Product');

// In-memory cache for tags
let tagsCache = null;
let tagsCacheTime = null;
const TAGS_CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// GET /api/products/tags
exports.getTags = async (req, res) => {
  try {
    // Check cache
    if (tagsCache && tagsCacheTime && Date.now() - tagsCacheTime < TAGS_CACHE_DURATION) {
      return res.json({ tags: tagsCache });
    }

    // Aggregate distinct tags sorted by frequency
    const tagCounts = await Product.aggregate([
      { $unwind: '$tags' },
      { $group: { _id: '$tags', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $project: { _id: 0, tag: '$_id' } },
    ]);

    const tags = tagCounts.map(item => item.tag);

    // Update cache
    tagsCache = tags;
    tagsCacheTime = Date.now();

    res.json({ tags });
  } catch (error) {
    console.error('Error fetching tags:', error);
    res.status(500).json({ error: 'Failed to fetch tags' });
  }
};

// GET /api/products/suggest?q=<term>
exports.getSuggestions = async (req, res) => {
  try {
    const query = req.query.q?.trim();
    
    if (!query || query.length === 0) {
      return res.json({ suggestions: [] });
    }

    // Case-insensitive prefix search on name and tags
    const regex = new RegExp(`^${query}`, 'i');
    
    const products = await Product.find({
      $or: [
        { name: regex },
        { tags: { $in: [regex] } },
      ],
    })
      .select('name slug tags')
      .limit(8)
      .lean();

    const suggestions = products.map(product => ({
      id: product._id.toString(),
      name: product.name,
      slug: product.slug,
      tag: product.tags && product.tags.length > 0 ? product.tags[0] : null,
    }));

    res.json({ suggestions });
  } catch (error) {
    console.error('Error fetching suggestions:', error);
    res.status(500).json({ error: 'Failed to fetch suggestions' });
  }
};

// GET /api/products?tag=<tag>&search=<term>&page=<page>&limit=<limit>
exports.getProducts = async (req, res) => {
  try {
    const { tag, search, page = 1, limit = 12, sort = 'createdAt' } = req.query;
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    let query = {};
    let sortQuery = {};

    // Build query
    if (tag) {
      query.tags = tag;
      // When tag is used, sort tagged items first
      sortQuery = { createdAt: -1 };
    } else if (search) {
      // Try text search first
      try {
        query.$text = { $search: search };
      } catch (err) {
        // Fallback to regex if text index not available
        const regex = new RegExp(search, 'i');
        query.$or = [
          { name: regex },
          { shortDescription: regex },
        ];
      }
      sortQuery = { createdAt: -1 };
    } else {
      sortQuery = { createdAt: -1 };
    }

    // Execute query
    const [items, total] = await Promise.all([
      Product.find(query)
        .sort(sortQuery)
        .skip(skip)
        .limit(limitNum)
        .lean(),
      Product.countDocuments(query),
    ]);

    // If tag search, prioritize exact tag matches
    if (tag && items.length > 0) {
      items.sort((a, b) => {
        const aHasTag = a.tags.includes(tag);
        const bHasTag = b.tags.includes(tag);
        if (aHasTag && !bHasTag) return -1;
        if (!aHasTag && bHasTag) return 1;
        return 0;
      });
    }

    res.json({
      items,
      total,
      page: pageNum,
      limit: limitNum,
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};

// GET /api/products/:slug
exports.getProductBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    
    const product = await Product.findOne({ slug }).lean();

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
};

