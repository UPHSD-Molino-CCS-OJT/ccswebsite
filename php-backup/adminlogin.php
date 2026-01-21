<?php
session_start();
include 'config.php';

// Redirect if already logged in
if (isset($_SESSION['admin_logged_in'])) {
    header("Location: admin.php");
    exit();
}

$error = "";

if (isset($_POST['login'])) {
    $username = mysqli_real_escape_string($conn, $_POST['username']);
    $password = $_POST['password']; // Plain text from form

    // Query to find the admin user
    $query = "SELECT * FROM admins WHERE username = '$username' LIMIT 1";
    $result = mysqli_query($conn, $query);

    if (mysqli_num_rows($result) > 0) {
        $admin = mysqli_fetch_assoc($result);
        
        // Verify password (Assuming you use password_hash in DB)
        if (password_verify($password, $admin['password'])) {
            $_SESSION['admin_logged_in'] = true;
            $_SESSION['admin_user'] = $admin['username'];
            header("Location: admin.php");
            exit();
        } else {
            $error = "Invalid password.";
        }
    } else {
        $error = "Admin user not found.";
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <title>Admin Login - CCS Portal</title>
</head>
<body class="bg-blue-900 h-screen flex items-center justify-center p-6">

    <div class="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div class="p-8 text-center bg-gray-50 border-b">
            <img src="images/ccslogo.png" alt="Logo" class="h-20 mx-auto mb-4">
            <h2 class="text-2xl font-black text-blue-900 uppercase italic">Admin Portal</h2>
            <p class="text-gray-500 text-sm">Please sign in to manage content</p>
        </div>

        <form method="POST" class="p-8 space-y-6">
            <?php if ($error): ?>
                <div class="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-bold border border-red-100">
                    <?php echo $error; ?>
                </div>
            <?php endif; ?>

            <div>
                <label class="block text-xs font-black uppercase text-gray-400 mb-2 tracking-widest">Username</label>
                <input type="text" name="username" required 
                       class="w-full border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition">
            </div>

            <div>
                <label class="block text-xs font-black uppercase text-gray-400 mb-2 tracking-widest">Password</label>
                <input type="password" name="password" required 
                       class="w-full border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition">
            </div>

            <button type="submit" name="login" 
                    class="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-200">
                Sign In
            </button>
            
            <a href="index.php" class="block text-center text-sm text-gray-400 hover:text-gray-600">Back to Website</a>
        </form>
    </div>

</body>
</html>