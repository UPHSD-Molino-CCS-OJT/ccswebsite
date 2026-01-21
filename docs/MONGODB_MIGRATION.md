# MongoDB Migration Guide

## Database Migration from MySQL to MongoDB

The CCS Website has been successfully migrated from MySQL to MongoDB. This document provides information about the migration and how to set up your environment.

## What Changed

### Dependencies
- **Removed:** `mysql2`
- **Added:** `mongoose` (MongoDB ODM)

### Database Configuration
- **File:** `config/database.js`
- **Before:** MySQL connection pool
- **After:** MongoDB connection using `mongoose.connect()`
- **Environment Variable:** Now uses `MONGODB_URI` instead of `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`

### Models (New)
Created Mongoose schemas in the `models/` directory:

#### `models/Admin.js`
```javascript
{
  username: String (unique, required),
  password: String (required),
  timestamps: true (createdAt, updatedAt)
}
```

#### `models/Post.js`
```javascript
{
  title: String (default: 'CCS Updates'),
  category: String (default: 'Announcement'),
  content: String,
  image_path: String,
  is_special: Boolean (default: false),
  embed_link: String,
  timestamps: true (createdAt, updatedAt)
}
```

### Routes Updated
All route files have been updated to use Mongoose instead of SQL queries:

1. **routes/auth.js** - Admin authentication with Mongoose
2. **routes/posts.js** - Post CRUD operations with Mongoose
3. **routes/dashboard.js** - Dashboard statistics with MongoDB aggregation

## Setup Instructions

### 1. MongoDB Database
You need a MongoDB database. Options:

**Cloud (Recommended for Vercel):**
- **MongoDB Atlas** (Free tier available): https://www.mongodb.com/cloud/atlas
- **Railway**: https://railway.app (offers MongoDB hosting)

**Local Development:**
```bash
# Install MongoDB locally or use Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### 2. Environment Variables
Update your `.env` file:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/ccsblogs
# For MongoDB Atlas, use:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ccsblogs?retryWrites=true&w=majority

# Other variables remain the same
NODE_ENV=development
PORT=3000
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d
MAX_FILE_SIZE=5242880
```

### 3. Migrate Data (If you have existing MySQL data)

#### Option A: Manual Migration Script
Create a migration script to transfer data from MySQL to MongoDB:

```javascript
// migrate.js
const mysql = require('mysql2/promise');
const mongoose = require('mongoose');
const Admin = require('./models/Admin');
const Post = require('./models/Post');
require('dotenv').config();

async function migrate() {
    // Connect to MySQL
    const mysqlConn = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'ccsblogs'
    });

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);

    // Migrate Admins
    const [admins] = await mysqlConn.query('SELECT * FROM admins');
    for (const admin of admins) {
        await Admin.create({
            username: admin.username,
            password: admin.password
        });
    }
    console.log(`Migrated ${admins.length} admins`);

    // Migrate Posts
    const [posts] = await mysqlConn.query('SELECT * FROM posts');
    for (const post of posts) {
        await Post.create({
            title: post.title,
            category: post.category,
            content: post.content,
            image_path: post.image_path,
            is_special: post.is_special === 1,
            embed_link: post.embed_link,
            createdAt: post.created_at
        });
    }
    console.log(`Migrated ${posts.length} posts`);

    await mysqlConn.end();
    await mongoose.disconnect();
    console.log('Migration complete!');
}

migrate().catch(console.error);
```

Run migration:
```bash
npm install mysql2  # Temporarily for migration only
node migrate.js
npm uninstall mysql2
```

#### Option B: MongoDB Compass Import
1. Export MySQL data to JSON
2. Use MongoDB Compass to import JSON files into collections

### 4. Create Admin Account
Since passwords are hashed, create a new admin account in MongoDB:

```javascript
// createAdmin.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');
require('dotenv').config();

async function createAdmin() {
    await mongoose.connect(process.env.MONGODB_URI);
    
    const hashedPassword = await bcrypt.hash('yourPassword', 10);
    
    await Admin.create({
        username: 'CCSDeptAdmin2026',
        password: hashedPassword
    });
    
    console.log('Admin created successfully');
    await mongoose.disconnect();
}

createAdmin().catch(console.error);
```

Run:
```bash
node createAdmin.js
```

## Key Differences: MongoDB vs MySQL

### Data Type Changes
- **MySQL `id` (int)** → **MongoDB `_id` (ObjectId)**
- **MySQL `created_at` (timestamp)** → **MongoDB `createdAt` (Date)** via timestamps
- **MySQL `is_special` (tinyint 0/1)** → **MongoDB `is_special` (Boolean true/false)**

### Query Changes
- SQL queries replaced with Mongoose methods
- Array operations use MongoDB operators: `$in`, `$nin`, `$ne`, `$exists`, `$or`
- Date grouping uses MongoDB aggregation pipeline
- Pagination uses `.limit()` and `.skip()`

### API Response Changes
- Post IDs now use `_id` instead of `id`
- Dates return ISO strings (MongoDB Date objects serialized to JSON)
- Frontend may need minor updates to handle `_id` vs `id`

## Testing

Start the development server:
```bash
npm run dev
```

You should see:
```
✅ MongoDB connected: <your-host>
🚀 Server running on port 3000
```

## Deployment to Vercel

1. **Use MongoDB Atlas** for production database
2. **Update Vercel environment variables:**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ccsblogs
   JWT_SECRET=your-production-secret
   NODE_ENV=production
   ```

3. **Deploy:**
   ```bash
   vercel --prod
   ```

## Troubleshooting

### Connection Issues
- Verify `MONGODB_URI` format
- For Atlas: Check IP whitelist (allow 0.0.0.0/0 for Vercel)
- Ensure network allows MongoDB port 27017

### Data Not Showing
- Verify database name in connection string matches
- Check collections exist: `admins` and `posts`
- Use MongoDB Compass to inspect data

### Authentication Errors
- Re-create admin account with proper bcrypt hash
- JWT secret must be consistent across restarts

## Rollback (If Needed)
If you need to rollback to MySQL:
1. Restore `server.js` as main entry point
2. Reinstall `mysql2`: `npm install mysql2`
3. Restore original route files from git history
4. Update `.env` with MySQL credentials

## Benefits of MongoDB

- **Serverless-friendly:** Better suited for Vercel/Lambda environments
- **Flexible schema:** Easier to add new fields without migrations
- **JSON-native:** Direct mapping between database and API responses
- **Atlas free tier:** Generous free hosting on MongoDB Atlas
- **Scalability:** Better horizontal scaling for future growth
