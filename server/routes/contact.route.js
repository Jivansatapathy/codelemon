/* Contact routes - Defines POST endpoint for contact form with validation and rate limiting */
const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contact.controller');
const rateLimiter = require('../middleware/rateLimiter');

// POST /api/contact (rate limited and validated)
router.post(
  '/',
  rateLimiter.contactLimiter,
  contactController.validateContact,
  contactController.submitContact
);

module.exports = router;

