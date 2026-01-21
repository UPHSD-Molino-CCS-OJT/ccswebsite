const express = require('express');
const Post = require('../models/Post');
const authMiddleware = require('../middleware/auth.middleware');

const router = express.Router();

// @route   GET /api/dashboard/stats
// @desc    Get dashboard statistics
// @access  Private
router.get('/stats', authMiddleware, async (req, res) => {
    try {
        // Total posts count
        const totalPosts = await Post.countDocuments();

        // Featured posts count
        const featuredPosts = await Post.countDocuments({ is_special: true });

        // Posts with embeds count
        const embedPosts = await Post.countDocuments({
            embed_link: { $ne: '', $exists: true }
        });

        // Category breakdown
        const categories = await Post.aggregate([
            {
                $group: {
                    _id: '$category',
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { count: -1 }
            },
            {
                $project: {
                    _id: 0,
                    category: '$_id',
                    count: 1
                }
            }
        ]);

        // Recent posts (last 5)
        const recentPosts = await Post.find()
            .select('title createdAt category')
            .sort({ createdAt: -1 })
            .limit(5)
            .lean();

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
