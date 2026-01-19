<?php
session_start();
if (!isset($_SESSION['admin_logged_in'])) {
    header("Location: adminlogin.php");
    exit();
}
include 'config.php';

// Check if ID exists to avoid errors
if (!isset($_GET['id'])) {
    header("Location: manageposts.php");
    exit();
}

$id = mysqli_real_escape_string($conn, $_GET['id']);
$result = mysqli_query($conn, "SELECT * FROM posts WHERE id = '$id'");
$post = mysqli_fetch_assoc($result);

if (isset($_POST['update'])) {
    $title_input = trim($_POST['title']);
    $title = !empty($title_input) ? mysqli_real_escape_string($conn, $title_input) : "CCS Updates";
    
    // --- FIX: Ensure category is captured or defaults to a string ---
    $category = isset($_POST['category']) ? mysqli_real_escape_string($conn, $_POST['category']) : 'Announcement';
    
    $content = mysqli_real_escape_string($conn, $_POST['content']);
    $embed_link = mysqli_real_escape_string($conn, $_POST['embed_link']);
    $is_special = isset($_POST['is_special']) ? 1 : 0;

    $image_path = $post['image_path'];

    if (isset($_FILES['new_image']) && $_FILES['new_image']['error'] == 0) {
        $target_dir = "uploads/";
        $file_name = time() . "_" . basename($_FILES["new_image"]["name"]);
        $target_file = $target_dir . $file_name;
        $imageFileType = strtolower(pathinfo($target_file, PATHINFO_EXTENSION));

        $allowed_types = ['jpg', 'png', 'jpeg', 'gif'];
        if (in_array($imageFileType, $allowed_types)) {
            if (move_uploaded_file($_FILES["new_image"]["tmp_name"], $target_file)) {
                $image_path = $file_name; 
            }
        }
    }

    $sql = "UPDATE posts SET 
            title='$title', 
            category='$category', 
            content='$content', 
            embed_link='$embed_link',
            is_special='$is_special',
            image_path='$image_path' 
            WHERE id='$id'";
    
    if (mysqli_query($conn, $sql)) {
        echo "<script>alert('Post updated successfully!'); window.location.href='manageposts.php';</script>";
    } else {
        echo "Error updating record: " . mysqli_error($conn);
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <title>Edit Post - CCS Admin</title>
</head>
<body class="bg-gray-100 p-10">
    <div class="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-md border border-gray-200">
        <h2 class="text-2xl font-bold mb-6 text-gray-800 border-b pb-4">Edit Post</h2>
        
        <form method="POST" enctype="multipart/form-data" class="space-y-6">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input type="text" name="title" value="<?php echo htmlspecialchars($post['title']); ?>" class="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Defaults to 'CCS Updates' if left blank">
            </div>

            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select name="category" class="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                    <option value="Announcement" <?php if($post['category'] == 'Announcement') echo 'selected'; ?>>Announcement</option>
                    <option value="Event" <?php if($post['category'] == 'Event') echo 'selected'; ?>>Event</option>
                    <option value="Happenings" <?php if($post['category'] == 'Happenings') echo 'selected'; ?>>Happenings</option>
                    <option value="Photo Gallery" <?php if($post['category'] == 'Photo Gallery') echo 'selected'; ?>>Photo Gallery</option>
                </select>
            </div>

            <div class="bg-blue-50 p-4 rounded-xl border border-blue-100">
                <label class="block text-sm font-bold text-blue-800 mb-1">Facebook/External Embed Code (Optional)</label>
                <textarea name="embed_link" rows="3" class="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-xs font-mono" placeholder='Paste <iframe> code here...'><?php echo htmlspecialchars($post['embed_link']); ?></textarea>
            </div>

            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Content</label>
                <textarea name="content" rows="5" class="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"><?php echo htmlspecialchars($post['content']); ?></textarea>
            </div>

            <div class="bg-gray-50 p-4 rounded-xl border border-gray-200">
                <label class="block text-sm font-medium text-gray-700 mb-3">Post Image</label>
                <?php if(!empty($post['image_path'])): ?>
                    <div class="mb-3">
                        <img src="uploads/<?php echo $post['image_path']; ?>" class="h-32 rounded shadow-sm border">
                    </div>
                <?php endif; ?>
                <input type="file" name="new_image" class="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition">
            </div>

            <div class="flex items-center space-x-3 bg-red-50 p-4 rounded-lg border border-red-100">
                <input type="checkbox" name="is_special" id="is_special" value="1" <?php if($post['is_special'] == 1) echo 'checked'; ?> class="w-5 h-5 text-red-600 border-gray-300 rounded focus:ring-red-500 cursor-pointer">
                <label for="is_special" class="text-sm font-semibold text-red-700 uppercase tracking-tight cursor-pointer">
                    Mark as Special Announcement (Pin to top)
                </label>
            </div>

            <div class="pt-4">
                <button type="submit" name="update" class="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200">
                    Save Changes
                </button>
                <a href="manageposts.php" class="block text-center text-gray-500 mt-4 hover:text-gray-800 transition">Cancel and Go Back</a>
            </div>
        </form>
    </div>
</body>
</html>