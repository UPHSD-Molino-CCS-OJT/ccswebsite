const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Import routes
const authRoutes = require('./routes/auth.routes');
const postsRoutes = require('./routes/posts.routes');
const dashboardRoutes = require('./routes/dashboard.routes');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files - serve client/public and uploads
app.use(express.static(path.join(__dirname, '..', 'client', 'public')));
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// Serve component HTML files
app.use('/components', express.static(path.join(__dirname, '..', 'client', 'views', 'components')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/posts', postsRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Serve HTML files from client/views
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'client', 'views', 'index.html'));
});

app.get('/admin.html', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'client', 'views', 'admin.html'));
});

app.get('/admindashboard.html', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'client', 'views', 'admindashboard.html'));
});

app.get('/adminlogin.html', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'client', 'views', 'adminlogin.html'));
});

app.get('/archive.html', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'client', 'views', 'archive.html'));
});

app.get('/editpost.html', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'client', 'views', 'editpost.html'));
});

app.get('/manageposts.html', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'client', 'views', 'manageposts.html'));
});

app.get('/index.html', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'client', 'views', 'index.html'));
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

module.exports = app;
