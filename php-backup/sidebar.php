<?php
$current_page = basename($_SERVER['PHP_SELF']);
?>
<div class="w-64 h-screen bg-gray-900 text-white p-6 hidden md:block fixed shadow-2xl">
    <h2 class="text-xl font-black mb-10 tracking-widest text-blue-500 italic">CCS ADMIN</h2>
    <ul class="space-y-4">
        <li>
            <a href="admindashboard.php" class="flex items-center gap-3 <?php echo ($current_page == 'admindashboard.php') ? 'text-blue-400 font-bold bg-gray-800/50 p-2 rounded-lg' : 'text-gray-400 hover:text-white p-2'; ?>">
                <i class="fas fa-chart-line text-sm"></i> Dashboard
            </a>
        </li>
        <li>
            <a href="admin.php" class="flex items-center gap-3 <?php echo ($current_page == 'admin.php') ? 'text-blue-400 font-bold bg-gray-800/50 p-2 rounded-lg' : 'text-gray-400 hover:text-white p-2'; ?>">
                <i class="fas fa-plus-circle text-sm"></i> Create Post
            </a>
        </li>
        <li>
            <a href="manageposts.php" class="flex items-center gap-3 <?php echo ($current_page == 'manageposts.php') ? 'text-blue-400 font-bold bg-gray-800/50 p-2 rounded-lg' : 'text-gray-400 hover:text-white p-2'; ?>">
                <i class="fas fa-tasks text-sm"></i> Manage All Posts
            </a>
        </li>
        <hr class="border-gray-800 my-4">
        <li>
            <a href="index.php" target="_blank" class="text-gray-400 hover:text-white flex items-center gap-3 p-2">
                <i class="fas fa-external-link-alt text-sm"></i> View Website
            </a>
        </li>
    </ul>
    
    <div class="absolute bottom-10 left-6">
        <a href="logout.php" onclick="return confirm('Log out of admin session?')" class="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 font-bold">
            <i class="fas fa-sign-out-alt"></i> Logout
        </a>
    </div>
</div>