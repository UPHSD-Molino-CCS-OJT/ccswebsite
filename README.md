CCS Admin & News Management System
A sleek, high-performance web application designed for the College of Computing Studies to manage announcements, event archives, and social media integration with a modern, responsive UI.

✨ Features
Public Portal
📰 Dynamic News Feed - Real-time display of campus updates and announcements.

📂 Smart Archive System - Organized history filterable by year with glassmorphism UI.

🎥 Rich Media Embeds - Native support for YouTube, Facebook, and external interactive content.

modal View - Detailed post viewing without page reloads for a seamless experience.

📱 Ultra-Responsive - Optimized for mobile, tablet, and desktop viewing.

Admin Dashboard
📊 Website Statistics - Real-time counters for total posts, featured stories, and media content.

📝 Pro Content Creator - Full-featured editor with image uploading and embed code support.

📌 Featured Pining - One-click "Special Announcement" toggle to highlight priority news.

🛠️ Post Management - Complete CRUD (Create, Read, Update, Delete) capabilities.

🔐 Secure Access - Session-based authentication with protected administrative routes.

🎨 Consistent UI - Dark-themed sidebar with active-state tracking and intuitive icons.

Database & Backend
💾 MySQL Persistence - Relational structure for efficient content retrieval.

🔄 Auto-Sync Ready - Script architecture prepared for RSS/Facebook API integration.

🖼️ Image Handling - Automated file naming and directory management for uploads.

🚀 Optimized Queries - Fast year-based grouping for large archives.

🚀 Quick Start
Prerequisites
PHP (v7.4 or higher)

MySQL Server

Web Server (Apache/Nginx/XAMPP)

Installation
Clone the repository:

Configure Database:

Create a database named ccsblogs.

Import the provided database.sql file.

Edit config.php with your credentials:

PHP
$conn = mysqli_connect("localhost", "root", "password", "ccs_portal");
Setup Uploads:

Ensure the uploads/ folder exists and has write permissions.

Access the application:

Public Site: http://localhost/ccs-system/index.php

Admin Dashboard: http://localhost/ccs-system/admindashboard.php

📁 Project Structure
Plaintext
├── uploads/                # Store for published images
├── images/                 # CSS, JS, and brand logos
├── config.php              # Database connection settings
├── header.php              # Global navigation component
├── sidebar.php             # Admin navigation component
├── index.php               # Public landing page
├── archive.php             # Historical post records
├── admin.php               # Post creation form
├── manageposts.php         # Admin content list
├── delete.php              # Delete function handler
├── editpost.php            # Edit post feature handler
├── upload.php              # Upload feature handler
├── admindashboard.php      # Stats and overview
├── adminlogin.php          # Login page for Admin
└── logout.php              # Session destruction
🎯 Quality of Life Features
For Users
Stop-on-Close Video: Iframe embeds automatically stop playing when the modal is closed to prevent background noise.

Interactive Previews: Visual "Play" indicators on archive cards for video content.

Smooth Navigation: Zero-lag filtering between academic years in the archive.

For Admins
Activity Logging: Quick-view of the last 5 posts directly on the dashboard.

Visual Feedback: Color-coded status badges for different post categories.

Safety Checks: Confirmation prompts before deleting content or logging out.

🛠️ Technologies Used
Backend: PHP 8.x

Database: MySQL

Frontend: Tailwind CSS, Alpine.js (for modals)

Icons: Font Awesome 6.0

Animation: Tailwind Animate Plugin

👨‍💻 Credits
Developed by: Chris Ferrer

Deployed by: Michael Angelo Cantara

Institution: UPHSD - Molino Campus

Department: College of Computing Studies

Year: 2026

📄 License
This system is developed for the UPHSD - Molino Campus CCS Department.

Made with ❤️ for the CCS Department.