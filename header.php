<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <title>CCS Department Portal</title>
    <style>
        /* Hide scrollbars for clean carousel look */
        .carousel-container::-webkit-scrollbar { display: none; }
        .carousel-container { -ms-overflow-style: none; scrollbar-width: none; }
        
        /* Modal Transitions */
        #postModal { transition: opacity 0.3s ease, visibility 0.3s ease; }
        #postModal.hidden { opacity: 0; visibility: hidden; display: none; }
        #postModal.flex { opacity: 1; visibility: visible; }
    </style>
</head>
<body class="bg-gray-50 font-sans text-gray-900">

    <nav class="bg-blue-900 text-white p-3 shadow-xl sticky top-0 z-50">
        <div class="container mx-auto flex justify-between items-center">
            <div class="flex items-center">
                <img src="images/ccslogo.png" alt="CCS Logo" class="h-16 w-auto object-contain">
                
                <h1 class="text-2xl font-black tracking-tighter italic uppercase">
                    College of Computer Studies <span class="text-blue-400">- UPHSD Molino</span>
                </h1>
            </div>
            <div class="flex items-center gap-8 font-bold text-sm">
                <a href="index.php" class="hover:text-blue-300 transition">Home</a>
                <a href="archive.php" class="hover:text-blue-300 transition">Archive</a>
                
                <?php if (isset($_SESSION['admin_logged_in'])): ?>
                    <a href="admin.php" class="hover:text-blue-300 transition">Dashboard</a>
                    <a href="logout.php" class="bg-red-500 text-white px-5 py-2.5 rounded-xl hover:bg-red-600 transition shadow-lg">Logout</a>
                <?php else: ?>
                    <a href="adminlogin.php" class="bg-white text-blue-900 px-5 py-2.5 rounded-xl hover:bg-yellow-400 transition shadow-lg">Admin Login</a>
                <?php endif; ?>
            </div>
        </div>
    </nav>