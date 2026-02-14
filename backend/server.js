const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB Connection with fallback to in-memory database
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/fullstack-app';
let USE_MEMORY_DB = false;

mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 3000 })
  .then(() => {
    console.log('✅ MongoDB connected successfully');
    USE_MEMORY_DB = false;
  })
  .catch((err) => {
    console.warn('⚠️  MongoDB not available, using in-memory database (demo mode)');
    console.log('ℹ️  To use MongoDB: Install MongoDB locally or use MongoDB Atlas');
    USE_MEMORY_DB = true;
  });

// Export flag for routes to use
app.set('USE_MEMORY_DB', () => USE_MEMORY_DB);

// Import routes
const itemRoutes = require('./routes/items');
const authRoutes = require('./routes/auth');
const circularRoutes = require('./routes/circulars');

// Use routes
app.use('/api/items', itemRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/circulars', circularRoutes);

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running!' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
