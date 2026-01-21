const mongoose = require('mongoose');
const fs = require('fs').promises;
const path = require('path');
const Post = require('../server/models/Post');
const cloudinary = require('../server/config/cloudinary');
require('dotenv').config();

// Helper function to upload image to Cloudinary
async function uploadToCloudinary(filePath, publicId) {
    try {
        const result = await cloudinary.uploader.upload(filePath, {
            folder: 'ccs-posts',
            public_id: publicId,
            resource_type: 'image',
            fetch_format: 'auto',
            quality: 'auto'
        });
        return result;
    } catch (error) {
        console.error(`❌ Error uploading ${filePath}:`, error.message);
        throw error;
    }
}

async function migrateToCloudinary() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Get all posts with local image paths
        const posts = await Post.find({
            image_path: { $ne: null, $exists: true }
        });

        console.log(`\n📊 Found ${posts.length} posts with images`);

        const uploadsDir = path.join(__dirname, '..', 'uploads');
        let migratedCount = 0;
        let skippedCount = 0;
        let errorCount = 0;

        for (const post of posts) {
            // Skip if already migrated (URL starts with http)
            if (post.image_path && post.image_path.startsWith('http')) {
                console.log(`⏭️  Skipping post ${post._id} - already using Cloudinary URL`);
                skippedCount++;
                continue;
            }

            // Skip if no image_path
            if (!post.image_path) {
                console.log(`⏭️  Skipping post ${post._id} - no image path`);
                skippedCount++;
                continue;
            }

            const localImagePath = path.join(uploadsDir, post.image_path);

            try {
                // Check if file exists
                await fs.access(localImagePath);

                // Generate unique public_id
                const publicId = `post_${post._id}_${Date.now()}`;

                console.log(`\n🔄 Migrating: ${post.image_path}`);
                console.log(`   Post ID: ${post._id}`);
                console.log(`   Title: ${post.title}`);

                // Upload to Cloudinary
                const uploadResult = await uploadToCloudinary(localImagePath, publicId);

                // Update post in database
                post.image_path = uploadResult.secure_url;
                post.cloudinary_id = uploadResult.public_id;
                await post.save();

                console.log(`✅ Migrated successfully`);
                console.log(`   Cloudinary URL: ${uploadResult.secure_url}`);
                console.log(`   Public ID: ${uploadResult.public_id}`);

                migratedCount++;

            } catch (error) {
                if (error.code === 'ENOENT') {
                    console.error(`❌ File not found: ${post.image_path}`);
                    console.log(`   Post ID: ${post._id} - keeping existing path`);
                } else {
                    console.error(`❌ Error migrating ${post.image_path}:`, error.message);
                }
                errorCount++;
            }
        }

        console.log(`\n
╔═══════════════════════════════════════════╗
║       MIGRATION SUMMARY                   ║
╠═══════════════════════════════════════════╣
║  Total posts with images: ${posts.length.toString().padEnd(15)} ║
║  Successfully migrated:   ${migratedCount.toString().padEnd(15)} ║
║  Skipped (already done):  ${skippedCount.toString().padEnd(15)} ║
║  Errors:                  ${errorCount.toString().padEnd(15)} ║
╚═══════════════════════════════════════════╝
        `);

        if (migratedCount > 0) {
            console.log('\n✅ Migration complete!');
            console.log('💡 You can now safely delete the /uploads folder');
        } else {
            console.log('\n⚠️  No images were migrated');
        }

    } catch (error) {
        console.error('\n❌ Migration failed:', error);
        process.exit(1);
    } finally {
        await mongoose.connection.close();
        console.log('\n👋 Database connection closed');
    }
}

// Run migration
console.log(`
╔═══════════════════════════════════════════╗
║   CCS Website - Cloudinary Migration     ║
║   Migrating local images to Cloudinary   ║
╚═══════════════════════════════════════════╝
`);

migrateToCloudinary();
