<?php
include 'config.php';

if (isset($_GET['id'])) {
    $id = mysqli_real_escape_string($conn, $_GET['id']);

    // 1. Get the image filename first so we can delete it from the folder
    $result = mysqli_query($conn, "SELECT image_path FROM posts WHERE id = '$id'");
    $row = mysqli_fetch_assoc($result);
    $imagePath = 'uploads/' . $row['image_path'];

    // 2. Delete the file from the server
    if (!empty($row['image_path']) && file_exists($imagePath)) {
        unlink($imagePath);
    }

    // 3. Delete the record from the database
    $sql = "DELETE FROM posts WHERE id = '$id'";
    if (mysqli_query($conn, $sql)) {
        echo "<script>alert('Post deleted!'); window.location.href='admin.php';</script>";
    } else {
        echo "Error deleting record: " . mysqli_error($conn);
    }
}
?>