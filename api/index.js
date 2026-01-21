const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('../config/database');
require('dotenv').config();

const app = express();

// Connect to MongoDB
connectDB();

// Import routes
const authRoutes = require('../routes/auth');
const postsRoutes = require('../routes/posts');
const dashboardRoutes = require('../routes/dashboard');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));
app.use('/images', express.static(path.join(__dirname, '..', 'images')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/posts', postsRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Serve HTML files for main routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'html', 'index.html'));
});

app.get('/admin.html', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'html', 'admin.html'));
});

app.get('/admindashboard.html', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'html', 'admindashboard.html'));
});

app.get('/adminlogin.html', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'html', 'adminlogin.html'));
});

app.get('/archive.html', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'html', 'archive.html'));
});

app.get('/editpost.html', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'html', 'editpost.html'));
});

app.get('/manageposts.html', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'html', 'manageposts.html'));
});

app.get('/index.html', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'html', 'index.html'));
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({ 
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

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
