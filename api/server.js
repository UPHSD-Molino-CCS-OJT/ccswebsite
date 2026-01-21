const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Import routes
const authRoutes = require('../routes/auth');
const postsRoutes = require('../routes/posts');
const dashboardRoutes = require('../routes/dashboard');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));
app.use('/images', express.static('images'));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/posts', postsRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Serve HTML files for main routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'html', 'index.html'));
});

app.get('/admin.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'html', 'admin.html'));
});

app.get('/admindashboard.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'html', 'admindashboard.html'));
});

app.get('/adminlogin.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'html', 'adminlogin.html'));
});

app.get('/archive.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'html', 'archive.html'));
});

app.get('/editpost.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'html', 'editpost.html'));
});

app.get('/manageposts.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'html', 'manageposts.html'));
});

app.get('/index.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'html', 'index.html'));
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

// Start server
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
