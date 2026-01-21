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
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <title>Manage Posts - CCS Admin</title>
</head>
<body class="bg-gray-100 flex">
    
    <?php include 'sidebar.php'; ?>

    <div class="flex-1 ml-64 p-10">
        <div class="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div class="p-6 border-b border-gray-100">
                <div class="flex justify-between items-center mb-6">
                    <div>
                        <h2 class="text-2xl font-bold text-gray-800">Manage Content</h2>
                        <p class="text-sm text-gray-500">Edit or remove your published updates</p>
                    </div>
                    <a href="admin.php" class="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-700 transition shadow-lg shadow-blue-100">+ New Post</a>
                </div>

                <form method="GET" class="flex flex-wrap gap-4 items-end bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <div>
                        <label class="block text-[10px] font-black uppercase text-gray-400 mb-1 tracking-widest">Category</label>
                        <select name="category" class="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none min-w-[150px]">
                            <option value="">All Categories</option>
                            <option value="Announcement" <?php if(isset($_GET['category']) && $_GET['category'] == 'Announcement') echo 'selected'; ?>>Announcement</option>
                            <option value="Event" <?php if(isset($_GET['category']) && $_GET['category'] == 'Event') echo 'selected'; ?>>Event</option>
                            <option value="Happenings" <?php if(isset($_GET['category']) && $_GET['category'] == 'Happenings') echo 'selected'; ?>>Happenings</option>
                            <option value="Photo Gallery" <?php if(isset($_GET['category']) && $_GET['category'] == 'Photo Gallery') echo 'selected'; ?>>Photo Gallery</option>
                        </select>
                    </div>

                    <div>
                        <label class="block text-[10px] font-black uppercase text-gray-400 mb-1 tracking-widest">Post Date</label>
                        <input type="date" name="date" value="<?php echo $_GET['date'] ?? ''; ?>" class="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none">
                    </div>

                    <div class="flex gap-2">
                        <button type="submit" class="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-900 transition">
                            <i class="fas fa-filter mr-2"></i>Filter
                        </button>
                        <?php if(isset($_GET['category']) || isset($_GET['date'])): ?>
                            <a href="manageposts.php" class="bg-white border border-gray-200 text-gray-500 px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-100 transition">
                                Clear
                            </a>
                        <?php endif; ?>
                    </div>
                </form>
            </div>
            
            <table class="w-full text-left border-collapse">
                <thead class="bg-gray-50">
                    <tr>
                        <th class="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest text-center">Status</th>
                        <th class="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest">Preview</th>
                        <th class="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest">Post Details</th>
                        <th class="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest">Category</th>
                        <th class="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest text-center">Actions</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-100">
                    <?php
                    include 'config.php';

                    // 1. DYNAMIC QUERY BUILDING
                    $where_clauses = [];
                    if (!empty($_GET['category'])) {
                        $cat = mysqli_real_escape_string($conn, $_GET['category']);
                        $where_clauses[] = "category = '$cat'";
                    }
                    if (!empty($_GET['date'])) {
                        $date = mysqli_real_escape_string($conn, $_GET['date']);
                        $where_clauses[] = "DATE(created_at) = '$date'";
                    }

                    $sql = "SELECT * FROM posts";
                    if (count($where_clauses) > 0) {
                        $sql .= " WHERE " . implode(' AND ', $where_clauses);
                    }
                    $sql .= " ORDER BY created_at DESC";

                    $query = mysqli_query($conn, $sql);

                    while($row = mysqli_fetch_assoc($query)):
                    ?>
                    <tr class="hover:bg-gray-50/50 transition group">
                        <td class="py-4 px-6 text-center">
                            <?php if($row['is_special']): ?>
                                <span title="Special Announcement" class="text-yellow-500 text-lg">
                                    <i class="fas fa-star"></i>
                                </span>
                            <?php else: ?>
                                <span class="text-gray-200"><i class="far fa-circle text-xs"></i></span>
                            <?php endif; ?>
                        </td>

                        <td class="py-4 px-6">
                            <?php if(!empty($row['embed_link'])): ?>
                                <div class="w-16 h-16 bg-blue-100 rounded-lg flex flex-col items-center justify-center text-blue-600 shadow-inner">
                                    <i class="fas fa-code text-lg"></i>
                                    <span class="text-[8px] font-bold uppercase mt-1">Embed</span>
                                </div>
                            <?php elseif($row['image_path']): ?>
                                <img src="uploads/<?php echo $row['image_path']; ?>" class="w-16 h-16 object-cover rounded-lg shadow-sm group-hover:scale-105 transition">
                            <?php else: ?>
                                <div class="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-[10px] text-gray-400 border border-dashed">No Media</div>
                            <?php endif; ?>
                        </td>

                        <td class="py-4 px-6">
                            <div class="font-bold text-gray-800 line-clamp-1"><?php echo htmlspecialchars($row['title']); ?></div>
                            <div class="flex items-center gap-2 mt-1">
                                <span class="text-[10px] text-gray-400 flex items-center gap-1">
                                    <i class="far fa-calendar-alt"></i> 
                                    <?php echo date('M d, Y', strtotime($row['created_at'])); ?>
                                </span>
                                <?php if(!empty($row['embed_link'])): ?>
                                    <span class="text-[9px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-bold uppercase tracking-tighter">Live Link</span>
                                <?php endif; ?>
                            </div>
                        </td>

                        <td class="py-4 px-6 text-sm">
                            <span class="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-wider">
                                <?php echo !empty($row['category']) ? htmlspecialchars($row['category']) : 'UNCATEGORIZED'; ?>
                            </span>
                        </td>

                        <td class="py-4 px-6 text-center">
                            <div class="flex justify-center items-center gap-3">
                                <a href="editpost.php?id=<?php echo $row['id']; ?>" class="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition">
                                    <i class="fas fa-edit text-sm"></i>
                                </a>
                                <a href="delete.php?id=<?php echo $row['id']; ?>" 
                                   onclick="return confirm('Permanently delete this post?')" 
                                   class="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition">
                                    <i class="fas fa-trash-alt text-sm"></i>
                                </a>
                            </div>
                        </td>
                    </tr>
                    <?php endwhile; ?>
                </tbody>
            </table>

            <?php if(mysqli_num_rows($query) == 0): ?>
                <div class="p-20 text-center">
                    <i class="fas fa-search text-gray-200 text-6xl mb-4"></i>
                    <p class="text-gray-400 font-medium">No results match your filters.</p>
                    <a href="manageposts.php" class="text-blue-600 text-sm font-bold mt-2 inline-block">Reset all filters</a>
                </div>
            <?php endif; ?>
        </div>
    </div>
</body>
</html>