/* Contact controller - Handles contact form submissions with validation, email sending, and database storage. Requires: SMTP_* env vars for email */
const { body, validationResult } = require('express-validator');
const Contact = require('../models/Contact');
const { sendNotificationEmail } = require('../utils/mailer');

// Validation rules
exports.validateContact = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ max: 100 }).withMessage('Name must be less than 100 characters'),
  body('email')
    .trim()
    .isEmail().withMessage('Valid email is required')
    .normalizeEmail(),
  body('phone')
    .trim()
    .notEmpty().withMessage('Phone number is required')
    .isLength({ max: 20 }).withMessage('Phone must be less than 20 characters'),
  body('message')
    .trim()
    .notEmpty().withMessage('Message is required')
    .isLength({ max: 2000 }).withMessage('Message must be less than 2000 characters'),
  body('subject')
    .trim()
    .notEmpty().withMessage('Subject is required')
    .isLength({ max: 200 }).withMessage('Subject must be less than 200 characters'),
];

// POST /api/contact
exports.submitContact = async (req, res) => {
  try {
    // Check validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, phone, message, subject } = req.body;

    // Sanitize inputs
    const sanitizedData = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      message: message ? message.trim() : '',
      subject: subject ? subject.trim() : '',
    };

    // Save to database
    const contact = new Contact(sanitizedData);
    await contact.save();

    // Send notification email in the background so the response is never blocked by email delivery.
    sendNotificationEmail(sanitizedData).catch((emailError) => {
      console.error('Email sending failed:', emailError.message || emailError);
    });

    res.json({
      success: true,
      message: 'Thank you for your message. We will get back to you soon.',
      id: contact._id,
    });
  } catch (error) {
    console.error('Error submitting contact:', error);
    res.status(500).json({ error: 'Failed to submit contact form' });
  }
};

