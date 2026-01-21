# CCS Website - AI Coding Agent Instructions

## Project Overview
This is a College of Computer Studies department portal featuring a blog/announcement system. The project was migrated from PHP to Node.js/Express with a MySQL database. The `php-backup/` directory contains the legacy codebase and should NOT be modified.

## Architecture & Data Flow

### Backend (Node.js/Express)
- **Entry point:** `server.js` - Express server with route registration and static file serving
- **Database:** MySQL connection pool in `config/database.js` - uses promisified mysql2 for async/await
- **Authentication:** JWT-based auth with bcrypt password hashing
  - Middleware in `middleware/auth.js` validates Bearer tokens
  - Token stored in client `localStorage` as `authToken`
  - Token expiry: 7 days (configurable via `JWT_EXPIRE` env var)

### Frontend (Vanilla JS + Tailwind CSS)
- **Component system:** Reusable HTML/JS components in `public/html/components/` and `public/js/components/`
  - `sidebar.js`/`sidebar.html` - Admin navigation with auto-highlighting based on current path
  - `header.js`/`header.html` - Public page header with dynamic auth links
  - Components auto-load via fetch when DOM is ready
- **Authentication utilities:** `public/js/utils/auth.js` provides:
  - `authenticatedFetch()` - Fetch wrapper that includes JWT token and handles 401 redirects
  - `getAuthToken()`, `isAuthenticated()`, `requireAuth()`
- **Page structure:** Each page has matching HTML (`public/html/*.html`) and JS (`public/js/*.js`) files

### Database Schema (MySQL)
**Tables:**
- `admins` - id, username, password (bcrypt hashed)
- `posts` - id, title, category, content, image_path, created_at, **is_special** (featured flag), **embed_link** (Facebook/YouTube iframes)

**Categories:** Announcement, Event, Happenings, Photo Gallery

## Critical Patterns & Conventions

### 1. Post Display Logic (Home Page)
The home page (`/api/posts/home`) uses specific filtering:
- **Featured carousel:** Posts where `is_special = 1`
- **Latest posts:** Regular posts excluding featured, Photo Gallery, Happenings, and posts with `embed_link`
- **Happenings grid:** Photo Gallery, Happenings categories OR posts with `embed_link` (social media embeds)

This separation exists because embed posts display interactive iframes instead of traditional content.

### 2. Authentication Flow
**Admin pages MUST:**
1. Include `<script src="/js/utils/auth.js"></script>` BEFORE page scripts
2. Use `authenticatedFetch()` for API calls requiring auth
3. Call `requireAuth()` on page load to redirect unauthenticated users

**Protected endpoints:** POST/PUT/DELETE for posts, GET `/api/dashboard/stats`
**Public endpoints:** GET posts, login, archive

### 3. File Uploads
- **Storage:** `uploads/` directory with unique timestamped filenames
- **Validation:** Only jpeg, jpg, png, gif; max 5MB (configurable via `MAX_FILE_SIZE` env var)
- **Middleware:** `multer` configured in `middleware/upload.js`
- **Usage:** Use `upload.single('image')` middleware, access file via `req.file`

### 4. Component Integration
When adding components to a page:
```html
<div id="sidebar-container"></div>
<script src="/js/components/sidebar.js"></script>
<script src="/js/your-page.js"></script> <!-- Component script MUST load first -->
```

Admin pages use `ml-64` (margin-left) for sidebar spacing with flexbox layout.

## Developer Workflows

### Start Development Server
```bash
npm run dev  # Uses nodemon for auto-restart
npm start    # Production mode
```

### Create Admin Account
```bash
# Generate password hash
node -e "const bcrypt = require('bcryptjs'); console.log(bcrypt.hashSync('yourPassword', 10));"

# Then insert into database:
# INSERT INTO admins (username, password) VALUES ('admin', '<hashed-password>');
```

### Database Setup
1. Import `ccsblogs.sql` into MySQL
2. Configure `.env` with DB credentials (DB_HOST, DB_USER, DB_PASSWORD, DB_NAME)
3. Ensure JWT_SECRET is set for token signing

### Testing Authentication
Access protected endpoints by including token in header:
```javascript
authenticatedFetch('/api/posts', {
    method: 'POST',
    body: JSON.stringify(data)
})
```

### Vercel Deployment
Deploy to Vercel for production hosting:
1. **Setup:** Requires external MySQL database (PlanetScale, Railway, etc.)
2. **Configure:** Set environment variables in Vercel dashboard
3. **Deploy:** `vercel` command or connect GitHub repo for auto-deployment
4. **Important:** File uploads need cloud storage (Vercel Blob/S3) - local uploads don't persist on serverless

See [VERCEL_DEPLOYMENT.md](../VERCEL_DEPLOYMENT.md) for complete deployment guide.

## Common Pitfalls

1. **Do NOT modify files in `php-backup/`** - This is archived legacy code
2. **Never use plain `fetch()` for protected endpoints** - Always use `authenticatedFetch()` from `utils/auth.js`
3. **FormData vs JSON:** When uploading files, do NOT set Content-Type header (multipart/form-data is automatic)
4. **Token expiry:** If getting 401 errors, check if token expired or `authToken` is missing from localStorage
5. **Component load order:** Component scripts (sidebar.js, header.js) must load BEFORE page-specific scripts
6. **Embed links:** Posts with `embed_link` are social media embeds - they display differently than regular posts
7. **Vercel file uploads:** `uploads/` directory is ephemeral on Vercel - implement cloud storage for production

## Key Files to Reference

- **Route patterns:** `routes/posts.js` lines 1-80 (filtering, pagination, CRUD operations)
- **Auth implementation:** `docs/AUTH_FIX.md` (detailed auth flow explanation)
- **Component system:** `docs/COMPONENTS.md`, `docs/IMPLEMENTATION_SUMMARY.md`
- **Database connection:** `config/database.js` (connection pool setup)
- **Upload config:** `middleware/upload.js` (file validation rules)

## Environment Variables (.env)
```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=ccsblogs
JWT_SECRET=<random-secret-key>
JWT_EXPIRE=7d
MAX_FILE_SIZE=5242880
```

## Tech Stack
- **Backend:** Node.js, Express 4, mysql2 (with promises), JWT, bcryptjs, multer
- **Frontend:** Vanilla JavaScript (ES6+), Tailwind CSS via CDN (@tailwindcss/browser@4)
- **Database:** MySQL/MariaDB
- **Dev tools:** nodemon
