const mongoose = require('mongoose');
const Post = require('../server/models/Post');
require('dotenv').config();

// Data from ccsblogs.sql
const postsData = [
    {
        title: 'Congratulations Perpetualite!',
        category: 'Announcement',
        content: 'The University of Perpetual Help System DALTA proudly receives an outstanding 4 Stars Overall Rating from the prestigious QS Stars Rating System — a global benchmark of academic excellence, innovation, and impact!\r\n\r\n#UPHSD #QSRating #ExcellenceInEducation\r\n#ProudPerpetualites',
        image_path: 'post_6965ab4c114349.35678955.jpg',
        createdAt: new Date('2023-10-10 02:00:00'),
        is_special: true,
        embed_link: ''
    },
    {
        title: 'CCS Department',
        category: 'Announcement',
        content: 'The CCSC, as the mother organization of the College of Computer Studies Department, is dedicated to representing the student body, creating opportunities, and leading initiatives that inspire growth, collaboration, and excellence. This year, our officers are ready to listen, to serve, and to lead with passion and heart for the entire CCS community. Together, we will continue to push boundaries, explore new innovations, and build a future where technology empowers every student.💛💙',
        image_path: 'post_6965ef5b42e530.56451289.jpg',
        createdAt: new Date('2023-10-10 02:00:00'),
        is_special: false,
        embed_link: ''
    },
    {
        title: '🎉 Happy Birthday, Judith Grace Portalito! 🥳',
        category: 'Event',
        content: 'Warmest birthday wishes to our dedicated and hardworking President of the CCSC Mother Organization. Your leadership, commitment, and passion truly inspire the entire College of Computer Studies. You bring unity, positivity, and strength to the organization, making every challenge easier and every success more meaningful.\r\n\r\nThank you for your tireless efforts and for always leading with heart and purpose. We are truly grateful for all that you do for the CCS community.\r\n\r\nMay your special day be filled with joy, love, and wonderful memories.\r\n\r\nWith love, your CCS Family! 💙✨',
        image_path: 'post_6965f68fc68166.80520892.jpg',
        createdAt: new Date('2023-10-10 02:00:00'),
        is_special: false,
        embed_link: ''
    },
    {
        title: 'CCS Updates',
        category: 'Happenings',
        content: '',
        image_path: '',
        createdAt: new Date('2022-01-01 04:00:00'),
        is_special: false,
        embed_link: '<iframe src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fweb.facebook.com%2Fccsuphsdmolino1%2Fposts%2Fpfbid0sXG5zuhbwimxRERg578AFXjsPy3QhJrim7CdB71Y5uBrzUFNinA2R8eD9YsmHsCNl&show_text=true&width=500" width="500" height="250" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>'
    },
    {
        title: 'CCS Updates',
        category: 'Happenings',
        content: '',
        image_path: '',
        createdAt: new Date('2022-01-01 04:00:00'),
        is_special: false,
        embed_link: '<iframe src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fweb.facebook.com%2Fccsuphsdmolino1%2Fposts%2Fpfbid0AK65wKa7eS6A6GHj5KoVcHSG69R1QVW4BRtfUSVDCMjA9pnWktv3gG4vjQyEizK2l&show_text=true&width=500" width="500" height="250" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>'
    },
    {
        title: 'CCS Updates',
        category: 'Happenings',
        content: '',
        image_path: null,
        createdAt: new Date('2026-01-14 10:28:38'),
        is_special: false,
        embed_link: '<iframe src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fweb.facebook.com%2Fccsuphsdmolino1%2Fposts%2Fpfbid036vwmUtGZRv5kpmbSjGbGvB3UEd1MTY29bGoJeS5C4pppCdiB86gmr6Zvqw6ov4kel&show_text=true&width=500" width="500" height="772" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>'
    }
];

async function migrateData() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');
        
        // Check if posts already exist
        const existingCount = await Post.countDocuments();
        if (existingCount > 0) {
            console.log(`⚠️ Database already contains ${existingCount} posts`);
            const readline = require('readline').createInterface({
                input: process.stdin,
                output: process.stdout
            });
            
            const answer = await new Promise(resolve => {
                readline.question('Do you want to clear existing data and migrate? (yes/no): ', resolve);
            });
            readline.close();
            
            if (answer.toLowerCase() !== 'yes') {
                console.log('❌ Migration cancelled');
                await mongoose.disconnect();
                return;
            }
            
            await Post.deleteMany({});
            console.log('🗑️ Cleared existing posts');
        }
        
        // Insert posts
        for (const postData of postsData) {
            await Post.create(postData);
        }
        
        console.log(`✅ Successfully migrated ${postsData.length} posts to MongoDB`);
        console.log('\nMigrated posts:');
        postsData.forEach((post, index) => {
            console.log(`  ${index + 1}. ${post.title} (${post.category})`);
        });
        
        await mongoose.disconnect();
        console.log('\n✅ Migration complete!');
        
    } catch (error) {
        console.error('❌ Migration error:', error.message);
        process.exit(1);
    }
}

migrateData();
