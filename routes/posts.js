const express = require('express');
const db = require('../config/database');
const authMiddleware = require('../middleware/auth');
const upload = require('../middleware/upload');
const fs = require('fs').promises;
const path = require('path');

const router = express.Router();

// @route   GET /api/posts
// @desc    Get all posts with optional filters
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { category, date } = req.query;
        
        let query = 'SELECT * FROM posts';
        const conditions = [];
        const params = [];

        if (category) {
            conditions.push('category = ?');
            params.push(category);
        }

        if (date) {
            conditions.push('DATE(created_at) = ?');
            params.push(date);
        }

        if (conditions.length > 0) {
            query += ' WHERE ' + conditions.join(' AND ');
        }

        query += ' ORDER BY created_at DESC';

        const [posts] = await db.query(query, params);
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
        const [featured] = await db.query(
            'SELECT * FROM posts WHERE is_special = 1 ORDER BY created_at DESC'
        );

        // Get featured post IDs to exclude from latest
        const featuredIds = featured.map(p => p.id);
        const excludeList = featuredIds.length > 0 ? featuredIds.join(',') : '0';

        // Get latest posts (excluding featured, Photo Gallery, and Happenings)
        const [latest] = await db.query(
            `SELECT * FROM posts 
             WHERE id NOT IN (${excludeList}) 
             AND category NOT IN ('Photo Gallery', 'Happenings') 
             AND (embed_link IS NULL OR embed_link = '') 
             ORDER BY created_at DESC LIMIT 6`
        );

        // Get happenings and gallery
        const [happenings] = await db.query(
            `SELECT * FROM posts 
             WHERE category IN ('Photo Gallery', 'Happenings') 
             OR (embed_link IS NOT NULL AND embed_link != '')
             ORDER BY created_at DESC LIMIT 8`
        );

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
        // Get distinct years
        const [yearsResult] = await db.query(
            'SELECT DISTINCT YEAR(created_at) as year FROM posts ORDER BY year DESC'
        );

        const years = [];

        for (const yearRow of yearsResult) {
            const year = yearRow.year;
            const [posts] = await db.query(
                'SELECT * FROM posts WHERE YEAR(created_at) = ? ORDER BY created_at DESC',
                [year]
            );
            
            years.push({
                year,
                posts
            });
        }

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
        const [posts] = await db.query(
            'SELECT * FROM posts WHERE id = ?',
            [req.params.id]
        );

        if (posts.length === 0) {
            return res.status(404).json({ message: 'Post not found' });
        }

        res.json(posts[0]);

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
        const isSpecial = is_special === '1' || is_special === 'true' ? 1 : 0;

        const [result] = await db.query(
            `INSERT INTO posts (title, category, content, embed_link, image_path, is_special, created_at) 
             VALUES (?, ?, ?, ?, ?, ?, NOW())`,
            [postTitle, postCategory, content || '', embed_link || '', imagePath, isSpecial]
        );

        res.status(201).json({
            success: true,
            message: 'Post created successfully',
            postId: result.insertId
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
        const [existingPosts] = await db.query('SELECT * FROM posts WHERE id = ?', [id]);
        
        if (existingPosts.length === 0) {
            return res.status(404).json({ message: 'Post not found' });
        }

        const existingPost = existingPosts[0];
        
        const postTitle = title && title.trim() ? title : 'CCS Updates';
        const postCategory = category || 'Announcement';
        const isSpecial = is_special === '1' || is_special === 'true' ? 1 : 0;
        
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

        await db.query(
            `UPDATE posts 
             SET title = ?, category = ?, content = ?, embed_link = ?, image_path = ?, is_special = ?
             WHERE id = ?`,
            [postTitle, postCategory, content || '', embed_link || '', imagePath, isSpecial, id]
        );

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
        const [posts] = await db.query('SELECT image_path FROM posts WHERE id = ?', [id]);
        
        if (posts.length === 0) {
            return res.status(404).json({ message: 'Post not found' });
        }

        const post = posts[0];

        // Delete image file if exists
        if (post.image_path) {
            const imagePath = path.join('uploads', post.image_path);
            await fs.unlink(imagePath).catch(err => console.error('File deletion error:', err));
        }

        // Delete post from database
        await db.query('DELETE FROM posts WHERE id = ?', [id]);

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
