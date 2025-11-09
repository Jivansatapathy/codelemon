/* API utility functions - Axios-based HTTP client for all backend API calls */
import axios from 'axios';

// In development, use Vite proxy (/api), in production use full URL
const API_BASE_URL = 'https://my-backend-206828888005.asia-south1.run.app/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// Add error interceptor for better error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNREFUSED' || error.message === 'Network Error') {
      error.message = 'Unable to connect to server. Please ensure the backend server is running on port 5000.';
    }
    return Promise.reject(error);
  }
);

// Get all unique tags
export const getTags = async () => {
  const response = await api.get('/products/tags');
  return response.data;
};

// Get search suggestions
export const getSuggestions = async (query) => {
  const response = await api.get('/products/suggest', {
    params: { q: query },
  });
  return response.data;
};

// Get products with filters (tag, search, pagination)
export const getProducts = async (params = {}) => {
  const response = await api.get('/products', { params });
  return response.data;
};

// Get product by slug
export const getProductBySlug = async (slug) => {
  const response = await api.get(`/products/${slug}`);
  return response.data;
};

// Submit contact form
export const submitContact = async (formData) => {
  const response = await api.post('/contact', formData);
  return response.data;
};

export default api;

