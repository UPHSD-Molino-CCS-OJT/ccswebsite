<?php
// Get the current filename to highlight the active link
$current_page = basename($_SERVER['PHP_SELF']);
?>
<div class="w-64 h-screen bg-gray-900 text-white p-6 hidden md:block fixed">
    <h2 class="text-xl font-bold mb-10 tracking-wider">CCS ADMIN</h2>
    <ul class="space-y-4">
        <li>
            <a href="admin.php" class="<?php echo ($current_page == 'admin.php') ? 'text-blue-400 font-medium' : 'text-gray-400 hover:text-white'; ?>">
                Create Post
            </a>
        </li>
        <li>
            <a href="manageposts.php" class="<?php echo ($current_page == 'manageposts.php') ? 'text-blue-400 font-medium' : 'text-gray-400 hover:text-white'; ?>">
                Manage All Posts
            </a>
        </li>
        <li>
            <a href="index.php" class="text-gray-400 hover:text-white flex items-center gap-2">
                View Website 
                <span class="text-[10px] bg-gray-700 px-1 rounded">↗</span>
            </a>
        </li>
    </ul>
    
    <div class="absolute bottom-10 left-6">
        <a href="logout.php" class="text-sm text-red-400 hover:text-red-300">Logout</a>
    </div>
</div>