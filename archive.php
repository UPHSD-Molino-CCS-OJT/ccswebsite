<?php 
session_start();
include 'header.php'; 
include 'config.php'; 
?>

<div class="container mx-auto py-12 px-6">
    <div class="mb-10 border-b pb-4">
        <h2 class="text-4xl font-black text-gray-800 tracking-tight">Post Archive</h2>
        <p class="text-gray-500">Browse all previous updates and announcements by year.</p>
    </div>

    <?php
    // Query to get distinct years from your posts
    $years_query = mysqli_query($conn, "SELECT DISTINCT YEAR(created_at) as post_year FROM posts ORDER BY post_year DESC");

    if (mysqli_num_rows($years_query) > 0):
        while ($year_row = mysqli_fetch_assoc($years_query)):
            $current_year = $year_row['post_year'];
    ?>
        <section class="mb-12">
            <div class="flex items-center gap-4 mb-6">
                <h3 class="text-2xl font-bold text-blue-900"><?php echo $current_year; ?></h3>
                <div class="flex-1 h-px bg-gray-200"></div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <?php
                // Fetch posts for this specific year
                $posts_query = mysqli_query($conn, "SELECT * FROM posts WHERE YEAR(created_at) = '$current_year' ORDER BY created_at DESC");
                while ($post = mysqli_fetch_assoc($posts_query)):
                ?>
                    <div class="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
                        <span class="text-[10px] font-bold text-blue-600 uppercase bg-blue-50 px-2 py-1 rounded">
                            <?php echo htmlspecialchars($post['category']); ?>
                        </span>
                        <h4 class="font-bold text-gray-800 mt-2 line-clamp-1"><?php echo htmlspecialchars($post['title']); ?></h4>
                        <p class="text-xs text-gray-400 mb-4"><?php echo date('M d, Y', strtotime($post['created_at'])); ?></p>
                        
                        <button onclick='openModal(<?php echo json_encode($post); ?>)' class="text-sm font-bold text-blue-900 hover:text-blue-700 underline">
                            View Post
                        </button>
                    </div>
                <?php endwhile; ?>
            </div>
        </section>
    <?php 
        endwhile; 
    else:
    ?>
        <div class="text-center py-20">
            <p class="text-gray-400">No archived posts found.</p>
        </div>
    <?php endif; ?>
</div>