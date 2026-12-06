/* MongoDB connection configuration - Establishes connection to MongoDB. Requires: MONGO_URI */
const mongoose = require('mongoose');

// Tolerate common paste mistakes: whitespace, wrapping quotes, "MONGO_URI=" prefix
const getMongoUri = () =>
  (process.env.MONGO_URI || '')
    .trim()
    .replace(/^MONGO_URI\s*=\s*/, '')
    .replace(/^['"]|['"]$/g, '')
    .trim();

const RETRY_MS = 10000;

// Keeps the HTTP server alive if MongoDB is unreachable (so the deploy healthcheck passes and the
// real error shows in the logs) and keeps retrying instead of exiting the process.
const connectDB = async () => {
  const uri = getMongoUri();
  if (!uri) {
    console.error('MONGO_URI is not set - add it to this service\'s Railway variables.');
  } else {
    try {
      const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 15000 });
      console.log(`MongoDB Connected: ${conn.connection.host}`);
      return;
    } catch (error) {
      console.error('MongoDB connection error:', error.message);
    }
  }
  console.error(`Retrying MongoDB connection in ${RETRY_MS / 1000}s`);
  setTimeout(connectDB, RETRY_MS);
};

module.exports = connectDB;
