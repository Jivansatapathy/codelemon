/* ProductDetail page - Full product information display with related products, tags, and images */
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProductBySlug, getProducts } from '../utils/api';
import ProductCard from '../components/ProductCard';
import { useSeo } from '../components/Seo';
import './ProductDetail.css';

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getProductBySlug(slug);
        setProduct(data);
        
        // Fetch related products (same tags)
        if (data.tags && data.tags.length > 0) {
          const relatedData = await getProducts({
            tag: data.tags[0],
            limit: 4,
            page: 1
          });
          // Filter out current product
          const filtered = (relatedData.items || []).filter(
            p => p._id !== data._id
          );
          setRelatedProducts(filtered.slice(0, 3));
        }
      } catch (err) {
        setError(err.message || 'Product not found');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [slug]);

  useSeo(!loading && (product ? {
    title: `${product.name} | Code Lemon Technologies`,
    description: product.shortDescription,
    label: product.name,
  } : { noindex: true, title: 'Product Not Found | Code Lemon Technologies' }));

  if (loading) {
    return (
      <div className="ProductDetail">
        <div className="container">
          <div className="ProductDetail__loading">
            <p>Loading product...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="ProductDetail">
        <div className="container">
          <div className="ProductDetail__error">
            <p>{error || 'Product not found'}</p>
            <button onClick={() => navigate('/products')} className="ProductDetail__back-button">
              Back to Products
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ProductDetail">
      <div className="container">
        <button 
          onClick={() => navigate(-1)} 
          className="ProductDetail__back-button"
          aria-label="Go back"
        >
          ← Back
        </button>

        <article className="ProductDetail__content">
          <div className="ProductDetail__images">
            {product.images && product.images.length > 0 ? (
              <img
                src={product.images[0]}
                alt={product.name}
                className="ProductDetail__image"
                loading="lazy"
              />
            ) : (
              <div className="ProductDetail__image-placeholder">
                No image available
              </div>
            )}
          </div>

          <div className="ProductDetail__info">
            <h1 className="ProductDetail__title">{product.name}</h1>
            
            {product.shortDescription && (
              <p className="ProductDetail__short-description">
                {product.shortDescription}
              </p>
            )}

            {product.price && (
              <div className="ProductDetail__price">
                ${product.price.toLocaleString()}
              </div>
            )}

            {product.tags && product.tags.length > 0 && (
              <div className="ProductDetail__tags">
                {product.tags.map((tag, index) => (
                  <Link
                    key={index}
                    to={`/products?tag=${encodeURIComponent(tag)}`}
                    className="ProductDetail__tag"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            )}

            {product.description && (
              <div className="ProductDetail__description">
                <h2>Description</h2>
                <p>{product.description}</p>
              </div>
            )}

            {product.meta && (
              <div className="ProductDetail__meta">
                {product.meta.client && (
                  <div className="ProductDetail__meta-item">
                    <strong>Client:</strong> {product.meta.client}
                  </div>
                )}
                {product.meta.resultKPI && (
                  <div className="ProductDetail__meta-item">
                    <strong>Result:</strong> {product.meta.resultKPI}
                  </div>
                )}
                {product.meta.date && (
                  <div className="ProductDetail__meta-item">
                    <strong>Date:</strong> {new Date(product.meta.date).toLocaleDateString()}
                  </div>
                )}
              </div>
            )}
          </div>
        </article>

        {relatedProducts.length > 0 && (
          <section className="ProductDetail__related">
            <h2 className="ProductDetail__related-title">Related Products</h2>
            <div className="ProductDetail__related-grid">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct._id} product={relatedProduct} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;

