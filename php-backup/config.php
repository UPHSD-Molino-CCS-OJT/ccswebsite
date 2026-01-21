<?php
$conn = mysqli_connect("localhost", "root", "", "ccsblogs");

if (!$conn) {
    die("Database connection failed: " . mysqli_connect_error());
}
?>