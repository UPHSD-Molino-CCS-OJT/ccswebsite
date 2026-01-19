# Component System Documentation

## Overview

The CCS Website now uses a component-based architecture for reusable UI elements. This allows for consistent UI across pages and easier maintenance.

## Components

### 1. Sidebar Component (Admin Pages)

**Location:** `public/html/components/sidebar.html`  
**Script:** `public/js/components/sidebar.js`

**Used In:**
- `/admin.html` - Create Post
- `/admindashboard.html` - Dashboard
- `/manageposts.html` - Manage Posts
- `/editpost.html` - Edit Post

**Features:**
- Automatic active page highlighting
- Logout functionality with confirmation
- Links to all admin sections
- View website link

**Usage:**
```html
<!-- In your HTML file -->
<div id="sidebar-container"></div>

<!-- Include the script before your page script -->
<script src="/js/components/sidebar.js"></script>
<script src="/js/your-page.js"></script>
```

The sidebar will automatically load when the DOM is ready.

### 2. Header Component (Public Pages)

**Location:** `public/html/components/header.html`  
**Script:** `public/js/components/header.js`

**Used In:**
- `/index.html` - Home Page
- `/archive.html` - Archive Page

**Features:**
- Dynamic authentication links (shows Dashboard/Logout when logged in)
- Responsive navigation
- Logo and branding
- Auto-detection of login status

**Usage:**
```html
<!-- In your HTML file -->
<div id="header-container"></div>

<!-- Include the script before your page script -->
<script src="/js/components/header.js"></script>
<script src="/js/your-page.js"></script>
```

The header will automatically load and update auth links based on login status.

## How It Works

### Sidebar Loading Process

1. On DOM load, the script checks for `#sidebar-container` element
2. Fetches `/html/components/sidebar.html` via AJAX
3. Injects the HTML into the container
4. Highlights the active navigation item based on current URL
5. Sets up logout event handler

### Header Loading Process

1. On DOM load, the script checks for `#header-container` element
2. Fetches `/html/components/header.html` via AJAX
3. Injects the HTML into the container
4. Checks localStorage for authentication token
5. Updates navigation links based on auth status
6. Sets up logout event handler if logged in

## Adding Components to New Pages

### For Admin Pages (with Sidebar):

1. Add sidebar container to HTML:
```html
<body class="bg-gray-100 flex">
    <!-- Sidebar will be injected here -->
    <div id="sidebar-container"></div>
    
    <div class="flex-1 ml-64 p-10">
        <!-- Your content -->
    </div>
</body>
```

2. Include Font Awesome (for icons):
```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
```

3. Include scripts before closing body:
```html
<script src="/js/components/sidebar.js"></script>
<script src="/js/your-page.js"></script>
```

### For Public Pages (with Header):

1. Add header container to HTML:
```html
<body class="bg-gray-50 font-sans text-gray-900">
    <!-- Header will be injected here -->
    <div id="header-container"></div>
    
    <!-- Your content -->
</body>
```

2. Include scripts before closing body:
```html
<script src="/js/components/header.js"></script>
<script src="/js/your-page.js"></script>
```

## Customization

### Adding New Sidebar Items

Edit `public/html/components/sidebar.html`:

```html
<li>
    <a href="/new-page.html" id="nav-newpage" class="flex items-center gap-3 text-gray-400 hover:text-white p-2">
        <i class="fas fa-icon-name text-sm"></i> New Page
    </a>
</li>
```

Then update `public/js/components/sidebar.js` to include the new route:

```javascript
const navLinks = {
    '/admindashboard.html': 'nav-dashboard',
    '/admin.html': 'nav-create',
    '/manageposts.html': 'nav-manage',
    '/new-page.html': 'nav-newpage'  // Add this
};
```

### Modifying Header Links

Edit `public/html/components/header.html` to add new navigation items:

```html
<a href="/new-page.html" class="hover:text-blue-300 transition">New Page</a>
```

## Authentication Integration

Both components check for `authToken` in localStorage:

```javascript
// Check if user is authenticated
const token = localStorage.getItem('authToken');
```

This token is set during login via the `/api/auth/login` endpoint.

## Benefits

✅ **Consistency** - Same UI across all pages  
✅ **Maintainability** - Update once, reflect everywhere  
✅ **Code Reuse** - No duplicate HTML/JS  
✅ **Easy Updates** - Modify components without touching every page  
✅ **Clean Code** - Separation of concerns  

## Troubleshooting

**Sidebar/Header not appearing:**
- Check browser console for errors
- Verify the container element exists with correct ID
- Ensure component files exist at correct paths
- Check that scripts are loaded in correct order

**Active navigation not highlighting:**
- Verify URL path matches exactly in the navLinks object
- Check that element IDs match between HTML and JS

**Logout not working:**
- Check that API endpoint `/api/auth/logout` is accessible
- Verify localStorage operations aren't blocked
- Check browser console for errors
