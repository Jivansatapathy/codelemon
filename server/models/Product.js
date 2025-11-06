/* Product Mongoose model - Schema for products with tags, images, metadata. Requires text index on name/shortDescription */
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  shortDescription: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    default: '',
  },
  tags: {
    type: [String],
    default: [],
    index: true,
  },
  images: {
    type: [String],
    default: [],
  },
  price: {
    type: Number,
    default: null,
  },
  meta: {
    client: {
      type: String,
      default: '',
    },
    resultKPI: {
      type: String,
      default: '',
    },
    date: {
      type: Date,
      default: null,
    },
  },
}, {
  timestamps: true,
});

// Text index for search
productSchema.index({ name: 'text', shortDescription: 'text' });

// Slug index for fast lookups
productSchema.index({ slug: 1 });

module.exports = mongoose.model('Product', productSchema);

