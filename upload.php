<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

include 'config.php';

if (isset($_POST['submit'])) {
    $is_special = isset($_POST['is_special']) ? 1 : 0;
    
    // Title Logic: Default to 'CCS Updates' if empty
    $title_input = trim($_POST['title']);
    $title = !empty($title_input) ? mysqli_real_escape_string($conn, $title_input) : "CCS Updates";
    
    // Capture Category, Content, and Embed Link
    $category = mysqli_real_escape_string($conn, $_POST['category']);
    $content = mysqli_real_escape_string($conn, $_POST['content']);
    $embed_link = mysqli_real_escape_string($conn, $_POST['embed_link']);

    // Handle File Upload
    $imageName = $_FILES['image']['name'];
    $imageTmpName = $_FILES['image']['tmp_name'];
    $imageSize = $_FILES['image']['size'];
    $imageError = $_FILES['image']['error'];
    
    if (!empty($imageName)) {
        $fileExt = explode('.', $imageName);
        $fileActualExt = strtolower(end($fileExt));
        $allowed = array('jpg', 'jpeg', 'png', 'gif');

        if (in_array($fileActualExt, $allowed)) {
            if ($imageError === 0) {
                if ($imageSize < 5000000) { 
                    $imageNewName = "post_" . uniqid('', true) . "." . $fileActualExt;
                    $fileDestination = 'uploads/' . $imageNewName;

                    if (move_uploaded_file($imageTmpName, $fileDestination)) {
                        // SQL for Post WITH Image
                        $sql = "INSERT INTO posts (title, category, content, image_path, is_special, embed_link) 
                                VALUES ('$title', '$category', '$content', '$imageNewName', '$is_special', '$embed_link')";
                        
                        if (mysqli_query($conn, $sql)) {
                            echo "<script>alert('Post uploaded successfully!'); window.location.href='manageposts.php';</script>";
                        } else {
                            echo "Error: " . mysqli_error($conn);
                        }
                    } else {
                        echo "Error moving file.";
                    }
                } else {
                    echo "File too big!";
                }
            } else {
                echo "Error uploading file.";
            }
        } else {
            echo "Invalid file type.";
        }
    } else {
        // SQL for Post WITHOUT Image
        $sql = "INSERT INTO posts (title, category, content, image_path, is_special, embed_link) 
                VALUES ('$title', '$category', '$content', NULL, '$is_special', '$embed_link')";
        
        if (mysqli_query($conn, $sql)) {
            echo "<script>alert('Post published!'); window.location.href='manageposts.php';</script>";
        } else {
            echo "Error: " . mysqli_error($conn);
        }
    }
}
?>