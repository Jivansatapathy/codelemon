/* API utility functions - Axios-based HTTP client for all backend API calls */
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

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

