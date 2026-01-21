<?php
session_start();
if (!isset($_SESSION['admin_logged_in'])) {
    header("Location: adminlogin.php");
    exit();
}
include 'config.php';

// --- DATABASE STATISTICS ---
// 1. Total Posts
$total_res = mysqli_query($conn, "SELECT COUNT(*) as total FROM posts");
$total_posts = mysqli_fetch_assoc($total_res)['total'];

// 2. Featured Posts
$featured_res = mysqli_query($conn, "SELECT COUNT(*) as total FROM posts WHERE is_special = 1");
$featured_posts = mysqli_fetch_assoc($featured_res)['total'];

// 3. Posts with Embeds (Videos/Links)
$embed_res = mysqli_query($conn, "SELECT COUNT(*) as total FROM posts WHERE embed_link IS NOT NULL AND embed_link != ''");
$embed_posts = mysqli_fetch_assoc($embed_res)['total'];

// 4. Category Breakdown
$cat_query = mysqli_query($conn, "SELECT category, COUNT(*) as count FROM posts GROUP BY category");

// 5. Recent Activity (Last 5 posts)
$recent_query = mysqli_query($conn, "SELECT title, created_at, category FROM posts ORDER BY created_at DESC LIMIT 5");
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <title>Dashboard - CCS Admin</title>
</head>
<body class="bg-gray-100 flex">

    <?php include 'sidebar.php'; ?>

    <div class="flex-1 ml-64 p-10">
        <div class="mb-8">
            <h1 class="text-3xl font-black text-gray-800">Website Dashboard</h1>
            <p class="text-gray-500 font-medium">Overview of your published content and statistics.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden">
                <div class="relative z-10">
                    <p class="text-xs font-black uppercase text-gray-400 tracking-widest mb-2">Total Published</p>
                    <h3 class="text-4xl font-black text-blue-600"><?php echo $total_posts; ?></h3>
                    <p class="text-sm text-gray-500 mt-2 font-medium">Active posts on website</p>
                </div>
                <i class="fas fa-file-alt absolute -bottom-4 -right-4 text-8xl text-gray-50 opacity-50"></i>
            </div>

            <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden">
                <div class="relative z-10">
                    <p class="text-xs font-black uppercase text-gray-400 tracking-widest mb-2">Featured Stories</p>
                    <h3 class="text-4xl font-black text-yellow-500"><?php echo $featured_posts; ?></h3>
                    <p class="text-sm text-gray-500 mt-2 font-medium">Carousel/Pinned items</p>
                </div>
                <i class="fas fa-star absolute -bottom-4 -right-4 text-8xl text-gray-50 opacity-50"></i>
            </div>

            <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden">
                <div class="relative z-10">
                    <p class="text-xs font-black uppercase text-gray-400 tracking-widest mb-2">Video & Embeds</p>
                    <h3 class="text-4xl font-black text-red-500"><?php echo $embed_posts; ?></h3>
                    <p class="text-sm text-gray-500 mt-2 font-medium">Interactive content</p>
                </div>
                <i class="fas fa-play-circle absolute -bottom-4 -right-4 text-8xl text-gray-50 opacity-50"></i>
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div class="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-8">
                <h4 class="text-lg font-black text-gray-800 mb-6 flex items-center gap-2">
                    <i class="fas fa-tags text-blue-500"></i> Content by Category
                </h4>
                <div class="space-y-4">
                    <?php while($cat = mysqli_fetch_assoc($cat_query)): ?>
                        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                            <span class="font-bold text-gray-700 uppercase text-xs tracking-wider"><?php echo $cat['category'] ?: 'Uncategorized'; ?></span>
                            <span class="bg-white px-4 py-1 rounded-full text-blue-600 font-black text-sm shadow-sm border border-gray-100"><?php echo $cat['count']; ?></span>
                        </div>
                    <?php endwhile; ?>
                </div>
            </div>

            <div class="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-8">
                <h4 class="text-lg font-black text-gray-800 mb-6 flex items-center gap-2">
                    <i class="fas fa-history text-green-500"></i> Recent Activity
                </h4>
                <div class="space-y-6">
                    <?php while($recent = mysqli_fetch_assoc($recent_query)): ?>
                        <div class="flex items-start gap-4">
                            <div class="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
                            <div>
                                <h5 class="font-bold text-gray-800 text-sm line-clamp-1"><?php echo htmlspecialchars($recent['title']); ?></h5>
                                <p class="text-[10px] text-gray-400 uppercase font-bold"><?php echo date('M d, Y', strtotime($recent['created_at'])); ?> • <?php echo $recent['category']; ?></p>
                            </div>
                        </div>
                    <?php endwhile; ?>
                </div>
                <a href="manageposts.php" class="block text-center mt-8 text-sm font-black text-blue-600 hover:underline">View All Posts →</a>
            </div>
        </div>
    </div>

</body>
</html>