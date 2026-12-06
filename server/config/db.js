/* MongoDB connection configuration - Establishes connection to MongoDB. Requires: MONGO_URI */
const mongoose = require('mongoose');

// Tolerate common paste mistakes: whitespace, wrapping quotes, "MONGO_URI=" prefix
const getMongoUri = () =>
  (process.env.MONGO_URI || '')
    .trim()
    .replace(/^MONGO_URI\s*=\s*/, '')
    .replace(/^['"]|['"]$/g, '')
    .trim();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(getMongoUri(), {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;

