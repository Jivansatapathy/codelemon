/* Products routes - Defines API endpoints for tags, suggestions, list, and detail with rate limiting */
const express = require('express');
const router = express.Router();
const productsController = require('../controllers/products.controller');
const rateLimiter = require('../middleware/rateLimiter');

// GET /api/products/tags
router.get('/tags', productsController.getTags);

// GET /api/products/suggest (rate limited)
router.get('/suggest', rateLimiter.suggestLimiter, productsController.getSuggestions);

// GET /api/products (list with filters)
router.get('/', productsController.getProducts);

// GET /api/products/:slug
router.get('/:slug', productsController.getProductBySlug);

module.exports = router;

