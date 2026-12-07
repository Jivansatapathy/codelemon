/* Careers routes - job application with resume upload, and the resume preview link */
const express = require('express');
const router = express.Router();
const careers = require('../controllers/careers.controller');
const rateLimiter = require('../middleware/rateLimiter');

// POST /api/careers/apply (rate limited and validated)
router.post('/apply', rateLimiter.contactLimiter, careers.uploadResume, careers.validateApplication, careers.apply);

router.get('/resume/:id/:token', careers.previewResume);

module.exports = router;
