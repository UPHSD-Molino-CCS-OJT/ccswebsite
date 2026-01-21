const app = require('./app');
const connectDB = require('./config/db');
require('dotenv').config();

// Connect to MongoDB
connectDB();

// Export the Express app for Vercel
module.exports = app;

// For local development
if (require.main === module) {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`
╔════════════════════════════════════════════╗
║   CCS Website Server                       ║
║   🚀 Server running on port ${PORT}           ║
║   📁 http://localhost:${PORT}                 ║
║   🔐 Environment: ${process.env.NODE_ENV || 'development'}              ║
╚════════════════════════════════════════════╝
        `);
    });
}
