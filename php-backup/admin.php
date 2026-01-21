<?php
session_start();
if (!isset($_SESSION['admin_logged_in'])) {
    header("Location: adminlogin.php");
    exit();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <title>Admin Dashboard</title>
</head>
<body class="bg-gray-100 flex">

    <?php include 'sidebar.php'; ?>

    <div class="flex-1 p-10">
        <div class="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
            <h2 class="text-2xl font-bold mb-6 text-gray-800">Create New Announcement</h2>
            
            <form action="upload.php" method="POST" enctype="multipart/form-data" class="space-y-6">
                <div>
                    <label class="block text-sm font-medium text-gray-700">Post Title</label>
                    <input type="text" name="title" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-3 border focus:ring-blue-500 focus:border-blue-500" placeholder="Defaults to 'CCS Updates' if left blank">
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700">Category</label>
                    <select name="category" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-3 border">
                        <option>Announcement</option>
                        <option>Event</option>
                        <option>Happenings</option>
                        <option>Photo Gallery</option>
                    </select>
                </div>

                <div class="bg-blue-50 p-4 rounded-lg border border-blue-100">
                    <label class="block text-sm font-bold text-blue-800 mb-1">Facebook/External Embed Code (Optional)</label>
                    <textarea name="embed_link" rows="3" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-3 border focus:ring-blue-500 focus:border-blue-500 text-xs font-mono" placeholder='Paste <iframe> code here...'></textarea>
                    <p class="text-[10px] text-blue-600 mt-2 italic">Paste the full "Embed" code from Facebook or YouTube here. This will display the interactive post on the landing page.</p>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700">Content</label>
                    <textarea name="content" rows="5" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-3 border" placeholder="Write the details here..."></textarea>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700">Upload Image</label>
                    <input type="file" name="image" class="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100">
                </div>

                <div class="flex items-center space-x-3 bg-red-50 p-4 rounded-lg border border-red-100">
                    <input type="checkbox" name="is_special" id="is_special" value="1" 
                        class="w-5 h-5 text-red-600 border-gray-300 rounded focus:ring-red-500">
                    <label for="is_special" class="text-sm font-semibold text-red-700 uppercase tracking-tight cursor-pointer">
                        Mark as Special Announcement (Pin to top)
                    </label>
                </div>

                <button type="submit" name="submit" class="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition shadow-lg shadow-blue-200">
                    Publish to Website
                </button>
            </form>
        </div>
    </div>
</body>
</html>