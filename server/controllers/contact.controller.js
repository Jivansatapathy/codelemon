/* Contact controller - Handles contact form submissions with validation, email sending, and database storage. Requires: SMTP_* env vars for email */
const { body, validationResult } = require('express-validator');
const Contact = require('../models/Contact');
const nodemailer = require('nodemailer');

const escapeHtml = (value = '') =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const parseRecipients = () =>
  (process.env.CONTACT_EMAIL || process.env.SMTP_USER || '')
    .split(',')
    .map((e) => e.trim())
    .filter(Boolean);

// Sends the contact notification. Prefers Resend (HTTPS API - works on hosts that block SMTP,
// such as Railway); falls back to SMTP when RESEND_API_KEY is not set.
const sendContactEmail = async (data) => {
  const recipients = parseRecipients();
  if (recipients.length === 0) return;

  const subject = `Contact Form: ${data.subject || 'New Inquiry'}`;
  const html = `
    <h2>New Contact Form Submission</h2>
    <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>
    ${data.subject ? `<p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>` : ''}
    ${data.message ? `<p><strong>Message:</strong><br>${escapeHtml(data.message).replace(/\n/g, '<br>')}</p>` : ''}
    <p><em>Submitted at: ${new Date().toLocaleString()}</em></p>
  `;

  if (process.env.RESEND_API_KEY) {
    // One request per recipient, so a recipient Resend rejects (e.g. before the sending domain is
    // verified) does not stop the others from receiving the email.
    const results = await Promise.allSettled(
      recipients.map(async (to) => {
        const response = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: process.env.RESEND_FROM || 'Code Lemon Website <onboarding@resend.dev>',
            to: [to],
            reply_to: data.email,
            subject,
            html,
          }),
        });
        if (!response.ok) {
          throw new Error(`${to}: Resend ${response.status}: ${await response.text()}`);
        }
      })
    );
    const failures = results.filter((r) => r.status === 'rejected');
    failures.forEach((f) => console.error('Email to recipient failed:', f.reason.message));
    return;
  }

  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT || 587,
      secure: process.env.SMTP_PORT === '465',
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
    await transporter.sendMail({ from: process.env.SMTP_USER, to: recipients, replyTo: data.email, subject, html });
  }
};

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
    .optional()
    .trim()
    .isLength({ max: 2000 }).withMessage('Message must be less than 2000 characters'),
  body('subject')
    .optional()
    .trim()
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
    sendContactEmail(sanitizedData).catch((emailError) => {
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

