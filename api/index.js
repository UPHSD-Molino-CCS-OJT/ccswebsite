const app = require('../server/app');
const connectDB = require('../server/config/db');
require('dotenv').config();

// Connect to MongoDB
connectDB();

// Export the Express app for Vercel serverless
module.exports = app;
