/* Admin sign-in */
const express = require('express');
const rateLimit = require('express-rate-limit');
const auth = require('../middleware/auth');

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  skipSuccessfulRequests: true,
  message: { error: 'Too many sign-in attempts, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});

router.post('/login', loginLimiter, (req, res) => {
  if (!auth.isConfigured()) {
    return res.status(503).json({ error: 'Admin sign-in is not set up on the server yet.' });
  }
  if (!auth.checkCredentials(req.body?.email, req.body?.password)) {
    return res.status(401).json({ error: 'Incorrect email or password.' });
  }
  res.json({ token: auth.createToken(), email: auth.adminEmail() });
});

router.get('/me', auth.requireAdmin, (req, res) => res.json({ email: auth.adminEmail() }));

module.exports = router;
