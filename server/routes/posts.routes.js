const express = require('express');
const Post = require('../models/Post');
const authMiddleware = require('../middleware/auth.middleware');
const upload = require('../middleware/upload.middleware');
const fs = require('fs').promises;
const path = require('path');

const router = express.Router();

// @route   GET /api/posts
// @desc    Get all posts with optional filters
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { category, date } = req.query;
        
        const query = {};

        if (category) {
            query.category = category;
        }

        if (date) {
            const startDate = new Date(date);
            const endDate = new Date(date);
            endDate.setDate(endDate.getDate() + 1);
            query.createdAt = { $gte: startDate, $lt: endDate };
        }

        const posts = await Post.find(query).sort({ createdAt: -1 }).lean();
        res.json(posts);

    } catch (error) {
        console.error('Get posts error:', error);
        res.status(500).json({ message: 'Error fetching posts' });
    }
});

// @route   GET /api/posts/home
// @desc    Get posts for home page (featured, latest, happenings)
// @access  Public
router.get('/home', async (req, res) => {
    try {
        // Get featured posts
        const featured = await Post.find({ is_special: true })
            .sort({ createdAt: -1 })
            .lean();

        // Get featured post IDs to exclude from latest
        const featuredIds = featured.map(p => p._id);

        // Get latest posts (excluding featured, Photo Gallery, and Happenings)
        const latest = await Post.find({
            _id: { $nin: featuredIds },
            category: { $nin: ['Photo Gallery', 'Happenings'] },
            $or: [
                { embed_link: { $exists: false } },
                { embed_link: '' }
            ]
        })
        .sort({ createdAt: -1 })
        .limit(6)
        .lean();

        // Get happenings and gallery
        const happenings = await Post.find({
            $or: [
                { category: { $in: ['Photo Gallery', 'Happenings'] } },
                { embed_link: { $ne: '', $exists: true } }
            ]
        })
        .sort({ createdAt: -1 })
        .limit(8)
        .lean();

        res.json({
            featured,
            latest,
            happenings
        });

    } catch (error) {
        console.error('Get home posts error:', error);
        res.status(500).json({ message: 'Error fetching home posts' });
    }
});

// @route   GET /api/posts/archive
// @desc    Get posts grouped by year
// @access  Public
router.get('/archive', async (req, res) => {
    try {
        // Get all posts sorted by date
        const allPosts = await Post.find()
            .sort({ createdAt: -1 })
            .lean();

        // Group posts by year
        const yearMap = {};
        allPosts.forEach(post => {
            const year = new Date(post.createdAt).getFullYear();
            if (!yearMap[year]) {
                yearMap[year] = [];
            }
            yearMap[year].push(post);
        });

        // Convert to array and sort by year descending
        const years = Object.keys(yearMap)
            .sort((a, b) => b - a)
            .map(year => ({
                year: parseInt(year),
                posts: yearMap[year]
            }));

        res.json({ years });

    } catch (error) {
        console.error('Get archive error:', error);
        res.status(500).json({ message: 'Error fetching archive' });
    }
});

// @route   GET /api/posts/:id
// @desc    Get single post by ID
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const post = await Post.findById(req.params.id).lean();

        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        res.json(post);

    } catch (error) {
        console.error('Get post error:', error);
        res.status(500).json({ message: 'Error fetching post' });
    }
});

// @route   POST /api/posts
// @desc    Create new post
// @access  Private
router.post('/', authMiddleware, upload.single('image'), async (req, res) => {
    try {
        const { title, category, content, embed_link, is_special } = req.body;
        
        const postTitle = title && title.trim() ? title : 'CCS Updates';
        const postCategory = category || 'Announcement';
        const imagePath = req.file ? req.file.filename : null;
        const isSpecial = is_special === '1' || is_special === 'true' ? true : false;

        const newPost = new Post({
            title: postTitle,
            category: postCategory,
            content: content || '',
            embed_link: embed_link || '',
            image_path: imagePath,
            is_special: isSpecial
        });

        await newPost.save();

        res.status(201).json({
            success: true,
            message: 'Post created successfully',
            postId: newPost._id
        });

    } catch (error) {
        console.error('Create post error:', error);
        // Delete uploaded file if post creation failed
        if (req.file) {
            await fs.unlink(req.file.path).catch(err => console.error('File cleanup error:', err));
        }
        res.status(500).json({ message: 'Error creating post' });
    }
});

// @route   PUT /api/posts/:id
// @desc    Update post
// @access  Private
router.put('/:id', authMiddleware, upload.single('new_image'), async (req, res) => {
    try {
        const { id } = req.params;
        const { title, category, content, embed_link, is_special } = req.body;

        // Get existing post
        const existingPost = await Post.findById(id);
        
        if (!existingPost) {
            return res.status(404).json({ message: 'Post not found' });
        }
        
        const postTitle = title && title.trim() ? title : 'CCS Updates';
        const postCategory = category || 'Announcement';
        const isSpecial = is_special === '1' || is_special === 'true' ? true : false;
        
        // Handle image update
        let imagePath = existingPost.image_path;
        if (req.file) {
            imagePath = req.file.filename;
            // Delete old image if exists
            if (existingPost.image_path) {
                const oldImagePath = path.join('uploads', existingPost.image_path);
                await fs.unlink(oldImagePath).catch(err => console.error('Old file cleanup error:', err));
            }
        }

        existingPost.title = postTitle;
        existingPost.category = postCategory;
        existingPost.content = content || '';
        existingPost.embed_link = embed_link || '';
        existingPost.image_path = imagePath;
        existingPost.is_special = isSpecial;

        await existingPost.save();

        res.json({
            success: true,
            message: 'Post updated successfully'
        });

    } catch (error) {
        console.error('Update post error:', error);
        // Delete uploaded file if update failed
        if (req.file) {
            await fs.unlink(req.file.path).catch(err => console.error('File cleanup error:', err));
        }
        res.status(500).json({ message: 'Error updating post' });
    }
});

// @route   DELETE /api/posts/:id
// @desc    Delete post
// @access  Private
router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        const { id } = req.params;

        // Get post to find image
        const post = await Post.findById(id);
        
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        // Delete image file if exists
        if (post.image_path) {
            const imagePath = path.join('uploads', post.image_path);
            await fs.unlink(imagePath).catch(err => console.error('File deletion error:', err));
        }

        // Delete post from database
        await Post.findByIdAndDelete(id);

        res.json({
            success: true,
            message: 'Post deleted successfully'
        });

    } catch (error) {
        console.error('Delete post error:', error);
        res.status(500).json({ message: 'Error deleting post' });
    }
});

module.exports = router;
