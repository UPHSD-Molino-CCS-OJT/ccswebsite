const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('../server/models/Admin');
require('dotenv').config();

async function createAdmin() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');
        
        const username = 'CCSDeptAdmin2026';
        const password = 'Admin@2026'; // Change this password
        
        // Check if admin already exists
        const existingAdmin = await Admin.findOne({ username });
        if (existingAdmin) {
            console.log('⚠️ Admin already exists! Deleting and recreating with new password hash...');
            await Admin.deleteOne({ username });
        }
        
        const hashedPassword = await bcrypt.hash(password, 10);
        
        await Admin.create({
            username,
            password: hashedPassword
        });
        
        console.log('✅ Admin created successfully');
        console.log(`   Username: ${username}`);
        console.log(`   Password: ${password}`);
        console.log('\n⚠️ IMPORTANT: Change this password after first login!');
        
        await mongoose.disconnect();
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

createAdmin();
