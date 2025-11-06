/* ProductCard component - Displays product preview with image, name, description, tags, and link */
import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <article className="ProductCard">
      <Link to={`/product/${product.slug}`} className="ProductCard__link">
        {product.images && product.images.length > 0 ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="ProductCard__image"
            loading="lazy"
          />
        ) : (
          <div className="ProductCard__image-placeholder">
            No image
          </div>
        )}
        
        <div className="ProductCard__content">
          <h3 className="ProductCard__title">{product.name}</h3>
          
          {product.shortDescription && (
            <p className="ProductCard__description">
              {product.shortDescription}
            </p>
          )}
          
          {product.tags && product.tags.length > 0 && (
            <div className="ProductCard__tags">
              {product.tags.slice(0, 3).map((tag, index) => (
                <span key={index} className="ProductCard__tag">
                  {tag}
                </span>
              ))}
            </div>
          )}
          
          {product.price && (
            <div className="ProductCard__price">
              ${product.price.toLocaleString()}
            </div>
          )}
        </div>
      </Link>
    </article>
  );
};

export default ProductCard;

