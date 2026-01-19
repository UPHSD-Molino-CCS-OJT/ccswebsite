const express = require('express');
const db = require('../config/database');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/dashboard/stats
// @desc    Get dashboard statistics
// @access  Private
router.get('/stats', authMiddleware, async (req, res) => {
    try {
        // Total posts count
        const [totalResult] = await db.query('SELECT COUNT(*) as total FROM posts');
        const totalPosts = totalResult[0].total;

        // Featured posts count
        const [featuredResult] = await db.query('SELECT COUNT(*) as total FROM posts WHERE is_special = 1');
        const featuredPosts = featuredResult[0].total;

        // Posts with embeds count
        const [embedResult] = await db.query(
            "SELECT COUNT(*) as total FROM posts WHERE embed_link IS NOT NULL AND embed_link != ''"
        );
        const embedPosts = embedResult[0].total;

        // Category breakdown
        const [categories] = await db.query(
            'SELECT category, COUNT(*) as count FROM posts GROUP BY category ORDER BY count DESC'
        );

        // Recent posts (last 5)
        const [recentPosts] = await db.query(
            'SELECT title, created_at, category FROM posts ORDER BY created_at DESC LIMIT 5'
        );

        res.json({
            totalPosts,
            featuredPosts,
            embedPosts,
            categories,
            recentPosts
        });

    } catch (error) {
        console.error('Get dashboard stats error:', error);
        res.status(500).json({ message: 'Error fetching dashboard statistics' });
    }
});

module.exports = router;
