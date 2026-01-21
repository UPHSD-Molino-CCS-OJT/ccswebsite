const express = require('express');
const Post = require('../models/Post');
const authMiddleware = require('../middleware/auth.middleware');
const upload = require('../middleware/upload.middleware');
const cloudinary = require('../config/cloudinary');

const router = express.Router();

// Helper function to upload image to Cloudinary
async function uploadToCloudinary(fileBuffer, publicId) {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: 'ccs-posts',
                public_id: publicId,
                resource_type: 'image',
                fetch_format: 'auto',
                quality: 'auto'
            },
            (error, result) => {
                if (error) reject(error);
                else resolve(result);
            }
        );
        uploadStream.end(fileBuffer);
    });
}

// Helper function to destroy image from Cloudinary
async function destroyFromCloudinary(publicId) {
    try {
        const result = await cloudinary.uploader.destroy(publicId);
        return result;
    } catch (error) {
        console.error('Cloudinary destroy error:', error);
        throw error;
    }
}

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
        const isSpecial = is_special === '1' || is_special === 'true' ? true : false;

        let imagePath = null;
        let cloudinaryPublicId = null;

        // Upload image to Cloudinary if provided
        if (req.file) {
            const uniqueId = `post_${Date.now()}_${Math.round(Math.random() * 1E9)}`;
            const uploadResult = await uploadToCloudinary(req.file.buffer, uniqueId);
            imagePath = uploadResult.secure_url;
            cloudinaryPublicId = uploadResult.public_id;
        }

        const newPost = new Post({
            title: postTitle,
            category: postCategory,
            content: content || '',
            embed_link: embed_link || '',
            image_path: imagePath,
            cloudinary_id: cloudinaryPublicId,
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
        let cloudinaryPublicId = existingPost.cloudinary_id;

        if (req.file) {
            // Delete old image from Cloudinary if exists
            if (existingPost.cloudinary_id) {
                await destroyFromCloudinary(existingPost.cloudinary_id)
                    .catch(err => console.error('Old image cleanup error:', err));
            }

            // Upload new image to Cloudinary
            const uniqueId = `post_${Date.now()}_${Math.round(Math.random() * 1E9)}`;
            const uploadResult = await uploadToCloudinary(req.file.buffer, uniqueId);
            imagePath = uploadResult.secure_url;
            cloudinaryPublicId = uploadResult.public_id;
        }

        existingPost.title = postTitle;
        existingPost.category = postCategory;
        existingPost.content = content || '';
        existingPost.embed_link = embed_link || '';
        existingPost.image_path = imagePath;
        existingPost.cloudinary_id = cloudinaryPublicId;
        existingPost.is_special = isSpecial;

        await existingPost.save();

        res.json({
            success: true,
            message: 'Post updated successfully'
        });

    } catch (error) {
        console.error('Update post error:', error);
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

        // Delete image from Cloudinary if exists
        if (post.cloudinary_id) {
            await destroyFromCloudinary(post.cloudinary_id)
                .catch(err => console.error('Image deletion error:', err));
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
