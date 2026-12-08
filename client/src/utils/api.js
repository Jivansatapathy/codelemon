/* API utility functions - Axios-based HTTP client for all backend API calls */
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL ||
  'https://my-backend-206828888005.asia-south1.run.app/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

const TOKEN_KEY = 'adminToken';
export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) =>
  (token ? localStorage.setItem(TOKEN_KEY, token) : localStorage.removeItem(TOKEN_KEY));

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Add error interceptor for better error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && getToken() && !error.config.url.startsWith('/auth/login')) {
      setToken(null);
      window.dispatchEvent(new Event('auth:expired'));
    }
    if (error.code === 'ECONNREFUSED' || error.message === 'Network Error') {
      error.message = 'Unable to connect to the API. Check the backend server and API URL.';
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

// Submit job application (FormData with an optional resume file)
export const submitApplication = async (formData) => {
  const response = await api.post('/careers/apply', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    timeout: 60000, // resume uploads can be slow on mobile connections
  });
  return response.data;
};

export default api;

