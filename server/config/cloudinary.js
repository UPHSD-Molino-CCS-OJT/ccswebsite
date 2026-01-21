const { v2: cloudinary } = require('cloudinary');
require('dotenv').config();

// Cloudinary configuration
cloudinary.config({ 
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'depbuoyqm', 
    api_key: process.env.CLOUDINARY_API_KEY || '369518878586481', 
    api_secret: process.env.CLOUDINARY_API_SECRET
});

module.exports = cloudinary;
