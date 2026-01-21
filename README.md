# CCS Website - Node.js Backend

A full-stack web application for the College of Computer Studies department portal, built with Node.js, Express, and MongoDB.

## 🚀 Features

- **Content Management**: Full CRUD operations for blog posts and announcements
- **Authentication**: JWT-based admin authentication system
- **File Uploads**: Image upload support with validation
- **Categories & Filters**: Organize posts by categories and dates
- **Featured Posts**: Carousel system for special announcements
- **Archive System**: Year-based post organization
- **Dashboard Analytics**: Statistics and insights for admins

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository or navigate to project directory**
   ```bash
   cd c:\Programming_Projects\ccswebsite
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Create/edit the `.env` file with your MongoDB connection:
   ```
   MONGODB_URI=mongodb://localhost:27017/ccsblogs
   # For MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ccsblogs
   
   JWT_SECRET=change-this-to-random-secret
   JWT_EXPIRE=7d
   MAX_FILE_SIZE=5242880
   PORT=3000
   ```

4. **Set up database**
   - For local MongoDB: Make sure MongoDB is running
   - For MongoDB Atlas: Create a free cluster at https://www.mongodb.com/cloud/atlas

5. **Create admin account**
   Use the provided utility script:
   ```bash
   node utils/createAdmin.js
   ```
   
   **Default credentials:**
   - Username: `CCSDeptAdmin2026`
   - Password: `Admin@2026`
   
   ⚠️ **Change this password after first login!**

6. **Migrate sample data (optional)**
   To populate the database with sample posts:
   ```bash
   node utils/migrateData.js
   ```

## 🏃 Running the Application

**Development mode (with auto-restart):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

## 📁 Project Structure

```
ccswebsite/
├── client/                     # Frontend (static files)
│   ├── public/
│   │   ├── css/               # Stylesheets
│   │   ├── js/                # Client-side JavaScript
│   │   │   ├── components/    # Reusable JS components
│   │   │   └── utils/         # Utility functions
│   │   └── images/            # Static images (logos, etc.)
│   │
│   └── views/                  # HTML templates
│       ├── index.html
│       ├── admin.html
│       ├── admindashboard.html
│       ├── adminlogin.html
│       ├── archive.html
│       ├── editpost.html
│       └── manageposts.html
│
├── server/                     # Backend
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   │
│   ├── models/                 # Mongoose schemas
│   │   ├── Admin.js
│   │   └── Post.js
│   │
│   ├── routes/                 # Express routes
│   │   ├── auth.routes.js
│   │   ├── posts.routes.js
│   │   └── dashboard.routes.js
│   │
│   ├── middleware/             # Custom middleware
│   │   ├── auth.middleware.js
│   │   └── upload.middleware.js
│   │
│   ├── app.js                  # Express app setup
│   └── server.js               # Server entry point
│
├── uploads/                    # Uploaded images directory
├── utils/
│   ├── createAdmin.js          # Script to create admin account
│   └── migrateData.js          # Script to migrate sample data
├── .env                        # Environment variables
├── .gitignore
├── package.json                # Dependencies
├── vercel.json                 # Vercel deployment config
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Admin logout

### Posts
- `GET /api/posts` - Get all posts (with optional filters)
- `GET /api/posts/home` - Get posts for home page
- `GET /api/posts/archive` - Get posts grouped by year
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create new post (requires auth)
- `PUT /api/posts/:id` - Update post (requires auth)
- `DELETE /api/posts/:id` - Delete post (requires auth)

### Dashboard
- `GET /api/dashboard/stats` - Get statistics (requires auth)

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
AutMONGODB_URI` | MongoDB connection string | mongodb://localhost:27017/ccsblogs |
| `JWT_SECRET` | JWT secret key | (required) |
| `JWT_EXPIRE` | Token expiration | 7d |
| `MAX_FILE_SIZE` | Max upload size (bytes) | 5242880 |
| `NODE_ENV` | Environment mode | development
| `PORT` | Server port | 3000 |
| `DB_HOST` | MySQL host | localhost |
| `DB_USER` | MySQL username | root |
| `DB_PASSWORD` | MySQL password | (empty) |
| `DB_NAME` | Database name | ccsblogs |
| `JWT_SECRET` | JWT secret key | (required) |
| `JWT_EXPIRE` | Token expiration | 7d |
| `MAX_FILE_SIZE` | Max upload size (bytes) | 5242880 |

## 🎨 Frontend Pages

- `/` or `/index.html` - Home page
- `/archive.html` - Post archive
- `/adminlogin.html` - Admin login
- `/admin.html` - Create new post
- `/admindashboard.html` - Admin dashboard
- `/manageposts.html` - Manage posts
- `/editpost.html` - Edit post

## 🛡️ Security Features

- Password hashing with bcrypt
- JWT token authentication
- File upload validation
- SQL injection prevention with parameterized queries
- CORS configuration
- MongoDB injection prevention with Mongoose

## 📦 Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM (Object Data Modeling)
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT authentication
- **multer**: File upload handling
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment variable management
- **express-validator**: Input validation

## 🐛 Troubleshooting

**Database connection issues:**
- Verify MongoDB is running (local) or MongoDB Atlas is accessible
- Check `MONGODB_URI` in `.env`
- For Atlas: Ensure IP whitelist allows connections (0.0.0.0/0 for development)

**File upload issues:**
- Check `uploads/` directory exists and has write permissions
- Verify file size limits in `.env`

**Authentication issues:**
- Ensure JWT_SECRET is set in `.env`
- Check token is included in Authorization header
- Verify admin account exists (run `node utils/createAdmin.js`)
� Deployment

### Vercel Deployment

This project is optimized for deployment on Vercel:

1. **Set up MongoDB Atlas** (free tier available)
2. **Configure environment variables** in Vercel dashboard:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `NODE_ENV=production`
   - `MAX_FILE_SIZE`
3. **Deploy**: Connect your GitHub repository to Vercel for automatic deployments

**Important Notes:**
- File uploads on Vercel require cloud storage (Vercel Blob, AWS S3, or Cloudinary)
- The `uploads/` directory is ephemeral on serverless platforms
- See [VERCEL_DEPLOYMENT.md](VERCEL_DEPLOYMENT.md) for detailed deployment guide
- See [docs/MONGODB_MIGRATION.md](docs/MONGODB_MIGRATION.md) for database migration details

## 📚 Additional Documentation

- [MongoDB Migration Guide](docs/MONGODB_MIGRATION.md) - Complete guide for MySQL to MongoDB migration
- [Authentication Implementation](docs/AUTH_FIX.md) - Detailed auth flow explanation
- [Component System](docs/COMPONENTS.md) - Frontend component architecture
- [Vercel Deployment](VERCEL_DEPLOYMENT.md) - Production deployment guide

## �
**Migration issues:**
- Run `node utils/migrateData.js` to populate sample data
- Check MongoDB connection is active before running scripts

## 📄 License

MIT
