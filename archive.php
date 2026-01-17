<?php 
session_start();
include 'header.php'; 
include 'config.php'; 
?>

<div id="postModal" class="hidden fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
    <div class="bg-white w-full max-w-4xl max-h-[90vh] rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col relative animate-in fade-in zoom-in duration-300">
        <button onclick="closeModal()" class="absolute top-6 right-6 z-50 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-transform hover:scale-110 cursor-pointer border border-gray-100">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M6 18L18 6M6 6l12 12" />
            </svg>
        </button>

        <div class="overflow-y-auto">
            <img id="modalImage" src="" class="w-full h-64 md:h-[400px] object-cover hidden" alt="Post Header">
            <div class="p-8 md:p-12">
                <span id="modalCategory" class="bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">Category</span>
                <h2 id="modalTitle" class="text-3xl md:text-4xl font-black text-gray-900 mt-6 mb-4 leading-tight">Title</h2>
                <p id="modalDate" class="text-gray-400 text-sm mb-8 flex items-center gap-2 italic">Date</p>
                <div id="modalContent" class="text-gray-700 text-lg leading-relaxed space-y-4 whitespace-pre-wrap"></div>
            </div>
        </div>
    </div>
</div>

<div class="container mx-auto py-12 px-6">
    <div class="mb-12 border-b border-gray-100 pb-6">
        <h2 class="text-5xl font-black text-gray-900 tracking-tighter">Post Archive</h2>
        <p class="text-gray-500 text-lg mt-2">Browse the history and milestones of CCS through the years.</p>
    </div>

    <?php
    $years_query = mysqli_query($conn, "SELECT DISTINCT YEAR(created_at) as post_year FROM posts ORDER BY post_year DESC");

    if (mysqli_num_rows($years_query) > 0):
        while ($year_row = mysqli_fetch_assoc($years_query)):
            $current_year = $year_row['post_year'];
    ?>
        <section class="mb-16">
            <div class="flex items-center gap-6 mb-8">
                <h3 class="text-3xl font-black text-blue-900"><?php echo $current_year; ?></h3>
                <div class="flex-1 h-px bg-gradient-to-r from-gray-200 to-transparent"></div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <?php
                $posts_query = mysqli_query($conn, "SELECT * FROM posts WHERE YEAR(created_at) = '$current_year' ORDER BY created_at DESC");
                while ($post = mysqli_fetch_assoc($posts_query)):
                ?>
                    <div class="bg-white rounded-[2rem] border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col">
                        <div class="relative h-40 bg-gray-100 overflow-hidden">
                            <?php if(!empty($post['image_path'])): ?>
                                <img src="uploads/<?php echo $post['image_path']; ?>" class="w-full h-full object-cover group-hover:scale-110 transition duration-500">
                            <?php else: ?>
                                <div class="w-full h-full flex items-center justify-center text-gray-300 bg-gray-50 uppercase text-[10px] font-bold">No Image</div>
                            <?php endif; ?>
                            <div class="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[9px] font-black text-blue-600 uppercase">
                                <?php echo htmlspecialchars($post['category']); ?>
                            </div>
                        </div>
                        
                        <div class="p-5 flex flex-col flex-1">
                            <h4 class="font-bold text-gray-800 mb-2 line-clamp-2 leading-snug"><?php echo htmlspecialchars($post['title']); ?></h4>
                            <p class="text-[11px] text-gray-400 mb-4"><?php echo date('F d, Y', strtotime($post['created_at'])); ?></p>
                            
                            <button onclick='openModal(<?php echo json_encode($post); ?>)' class="mt-auto w-full py-2.5 bg-blue-50 text-blue-700 rounded-xl text-xs font-black hover:bg-blue-600 hover:text-white transition-colors">
                                VIEW DETAILS
                            </button>
                        </div>
                    </div>
                <?php endwhile; ?>
            </div>
        </section>
    <?php 
        endwhile; 
    else:
    ?>
        <div class="text-center py-32 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
            <p class="text-gray-400 font-bold text-xl uppercase tracking-widest">No archived posts found</p>
        </div>
    <?php endif; ?>
</div>

<script>
    function openModal(post) {
        const modal = document.getElementById('postModal');
        const img = document.getElementById('modalImage');
        
        document.getElementById('modalTitle').innerText = post.title;
        document.getElementById('modalCategory').innerText = post.category;
        document.getElementById('modalDate').innerText = "Published on " + post.created_at;
        document.getElementById('modalContent').innerText = post.content;

        if(post.image_path) {
            img.src = 'uploads/' + post.image_path;
            img.classList.remove('hidden');
        } else {
            img.classList.add('hidden');
        }

        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        const modal = document.getElementById('postModal');
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = 'auto';
    }

    // Close modal when clicking outside of it
    window.onclick = function(e) {
        if (e.target.id == 'postModal') closeModal();
    }
</script>

</body>
</html>