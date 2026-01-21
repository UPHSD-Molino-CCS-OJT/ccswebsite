const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        default: 'CCS Updates'
    },
    category: {
        type: String,
        default: 'Announcement',
        enum: ['Announcement', 'Event', 'Happenings', 'Photo Gallery']
    },
    content: {
        type: String,
        default: ''
    },
    image_path: {
        type: String,
        default: null
    },
    cloudinary_id: {
        type: String,
        default: null
    },
    is_special: {
        type: Boolean,
        default: false
    },
    embed_link: {
        type: String,
        default: ''
    }
}, {
    timestamps: true
});

// Add index for common queries
postSchema.index({ category: 1, createdAt: -1 });
postSchema.index({ is_special: 1, createdAt: -1 });

module.exports = mongoose.model('Post', postSchema);
