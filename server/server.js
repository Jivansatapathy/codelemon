/* Main Express server entry point - Sets up middleware, routes, and error handling. Requires: PORT, MONGO_URI */
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const connectDB = require('./config/db');
const productsRoutes = require('./routes/products.route');
const contactRoutes = require('./routes/contact.route');
const careersRoutes = require('./routes/careers.route');
const authRoutes = require('./routes/auth.route');
const contentRoutes = require('./routes/content.route');

const app = express();
app.set('trust proxy', 1); // behind Railway's proxy (needed for correct client IPs in rate limiting)
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(helmet());
// Allow requests from any origin (the API serves public data and the contact form only).
app.use(cors({ origin: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging
app.use((req, res, next) => {
  // Keep resume link tokens out of the logs
  console.log(`${req.method} ${req.path.replace(/(\/resume\/[^/]+\/).+/, '$1***')}`);
  next();
});

// Routes
app.use('/api/products', productsRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/careers', careersRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/content', contentRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected', timestamp: new Date().toISOString() });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

