# Authentication Fix - Quick Guide

## What Was Fixed

The 401 Unauthorized error on `/api/dashboard/stats` was caused by missing JWT authentication tokens in API requests.

## Changes Made

### 1. Created Auth Utility (`public/js/utils/auth.js`)
- `getAuthToken()` - Retrieves JWT token from localStorage
- `isAuthenticated()` - Checks if user is logged in
- `authenticatedFetch()` - Fetch wrapper that includes JWT token
- `requireAuth()` - Redirects to login if not authenticated

### 2. Updated All Admin JavaScript Files
- ✅ `admindashboard.js` - Uses authenticated fetch, handles empty data
- ✅ `admin.js` - Uses authenticated fetch for post creation
- ✅ `editpost.js` - Uses authenticated fetch for post updates
- ✅ `manageposts.js` - Uses authenticated fetch for post deletion

### 3. Updated All Admin HTML Files
Added auth utility script before other scripts:
- ✅ `admin.html`
- ✅ `admindashboard.html`
- ✅ `manageposts.html`
- ✅ `editpost.html`

### 4. Updated Login Flow
- `adminlogin.js` - Now redirects to dashboard after successful login

## How to Test

### Step 1: Create Admin Account
```bash
# Generate password hash
node utils/hashPassword.js yourPassword123
```

### Step 2: Insert Admin into Database
```sql
INSERT INTO admins (username, password) 
VALUES ('admin', 'paste-hashed-password-here');
```

### Step 3: Start Server
```bash
npm start
```

### Step 4: Login
1. Go to `http://localhost:3000/adminlogin.html`
2. Login with username: `admin` and your password
3. Should redirect to dashboard with stats loaded

## API Endpoints That Require Auth

- `POST /api/posts` - Create post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post
- `GET /api/dashboard/stats` - Dashboard statistics

## API Endpoints That Don't Require Auth

- `POST /api/auth/login` - Login
- `GET /api/posts` - List posts
- `GET /api/posts/home` - Home page posts
- `GET /api/posts/archive` - Archive posts
- `GET /api/posts/:id` - Single post

## How Authentication Works

1. **Login**: User submits credentials → Server validates → Returns JWT token
2. **Storage**: Token stored in `localStorage` as `authToken`
3. **Requests**: Token included in `Authorization: Bearer <token>` header
4. **Validation**: Server validates token on protected routes
5. **Expiry**: Token expires after 7 days (configurable in `.env`)

## Troubleshooting

**Still getting 401 errors?**
- Check browser console for token: `localStorage.getItem('authToken')`
- Verify token is being sent in request headers (Network tab)
- Check JWT_SECRET matches between login and validation

**Dashboard shows 0 for all stats?**
- Check database has posts
- Verify database connection in server logs
- Check admins table exists and has user

**Can't login?**
- Verify admin user exists in database
- Check password hash was created correctly
- Look at server logs for errors
