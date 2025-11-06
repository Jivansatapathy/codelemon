/* Rate limiter middleware - Protects suggest and contact endpoints from abuse */
const rateLimit = require('express-rate-limit');

// Rate limiter for suggestions endpoint
const suggestLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 20, // 20 requests per minute
  message: 'Too many search requests, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

// Rate limiter for contact endpoint
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 requests per 15 minutes
  message: 'Too many contact requests, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = {
  suggestLimiter,
  contactLimiter,
};

