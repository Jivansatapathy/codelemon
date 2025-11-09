/* Products page - Displays filtered product catalog with tag and search query params, pagination */
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts } from '../utils/api';
import ProductCard from '../components/ProductCard';
import './Products.css';

const Products = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const limit = 12;

  const tag = searchParams.get('tag');
  const search = searchParams.get('search');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = {
          page,
          limit,
        };
        
        if (tag) {
          params.tag = tag;
        }
        
        if (search) {
          params.search = search;
        }

        const data = await getProducts(params);
        setProducts(data.items || []);
        setTotal(data.total || 0);
      } catch (err) {
        const errorMessage = err.response?.data?.error || err.message || 'Failed to load products';
        setError(errorMessage);
        setProducts([]);
        console.error('Products fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [tag, search, page]);

  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="Products">
      <div className="container">
        <div className="Products__header">
          <h1 className="Products__title">
            {tag ? `Products tagged "${tag}"` : search ? `Search results for "${search}"` : 'Our Products'}
          </h1>
          {total > 0 && (
            <p className="Products__count">
              Showing {products.length} of {total} products
            </p>
          )}
        </div>

        {loading ? (
          <div className="Products__loading">
            <p>Loading products...</p>
          </div>
        ) : error ? (
          <div className="Products__error">
            <p>{error}</p>
          </div>
        ) : products.length === 0 ? (
          <div className="Products__empty">
            <p>No products found. Try adjusting your filters or search term.</p>
          </div>
        ) : (
          <>
            <div className="Products__grid">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="Products__pagination">
                <button
                  className="Products__pagination-button"
                  onClick={() => handlePageChange(page - 1)}
                  disabled={page === 1}
                  aria-label="Previous page"
                >
                  Previous
                </button>
                <span className="Products__pagination-info">
                  Page {page} of {totalPages}
                </span>
                <button
                  className="Products__pagination-button"
                  onClick={() => handlePageChange(page + 1)}
                  disabled={page === totalPages}
                  aria-label="Next page"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Products;

