# CCS Website - Node.js Backend

A full-stack web application for the College of Computer Studies department portal, built with Node.js, Express, and MySQL.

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
- MySQL (v5.7 or higher)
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
   - Edit the `.env` file with your database credentials:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=ccsblogs
   JWT_SECRET=change-this-to-random-secret
   ```

4. **Import database**
   - Use the existing `ccsblogs.sql` file to create your database
   - Or use phpMyAdmin/MySQL Workbench to set up tables

5. **Create admin account**
   Run this SQL query to create an admin account:
   ```sql
   INSERT INTO admins (username, password) 
   VALUES ('admin', '$2a$10$YourHashedPasswordHere');
   ```
   
   Or use this Node.js script to hash a password:
   ```javascript
   const bcrypt = require('bcryptjs');
   const password = 'your-password';
   const hash = bcrypt.hashSync(password, 10);
   console.log(hash);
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

The server will start on `http://localhost:3000`

## 📁 Project Structure

```
ccswebsite/
├── config/
│   └── database.js          # MySQL connection configuration
├── middleware/
│   ├── auth.js             # JWT authentication middleware
│   └── upload.js           # Multer file upload configuration
├── routes/
│   ├── auth.js             # Authentication routes
│   ├── posts.js            # Posts CRUD routes
│   └── dashboard.js        # Dashboard statistics routes
├── public/
│   ├── html/               # HTML templates
│   └── js/                 # Client-side JavaScript
├── uploads/                # Uploaded images directory
├── images/                 # Static images (logos, etc.)
├── server.js              # Main Express server
├── package.json           # Dependencies
└── .env                   # Environment variables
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
Authorization: Bearer <your-token>
```

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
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
- Environment variable protection

## 📦 Dependencies

- **express**: Web framework
- **mysql2**: MySQL database driver
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT authentication
- **multer**: File upload handling
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment variable management
- **express-validator**: Input validation

## 🐛 Troubleshooting

**Database connection issues:**
- Verify MySQL is running
- Check credentials in `.env`
- Ensure database exists

**File upload issues:**
- Check `uploads/` directory exists and has write permissions
- Verify file size limits in `.env`

**Authentication issues:**
- Ensure JWT_SECRET is set in `.env`
- Check token is included in Authorization header

## 📄 License

ISC
