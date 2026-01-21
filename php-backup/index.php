<?php
session_start();
include 'config.php';

// --- 1. FETCH CAROUSEL POSTS ---
$special_query = "SELECT * FROM posts WHERE is_special = 1 ORDER BY created_at DESC";
$special_result = mysqli_query($conn, $special_query);
$special_posts = [];
$special_ids = [];
while ($row = mysqli_fetch_assoc($special_result)) {
    $special_posts[] = $row;
    $special_ids[] = $row['id'];
}

// --- 2. PREPARE EXCLUSION LIST ---
$exclude_list = !empty($special_ids) ? implode(',', $special_ids) : '0';

// --- 3. FETCH LATEST UPDATES ---
$query = "SELECT * FROM posts 
          WHERE id NOT IN ($exclude_list) 
          AND category NOT IN ('Photo Gallery', 'Happenings') 
          AND (embed_link IS NULL OR embed_link = '') 
          ORDER BY created_at DESC LIMIT 6";
$result = mysqli_query($conn, $query);

// --- 4. FETCH HAPPENINGS & GALLERY ---
$happenings_query = "SELECT * FROM posts 
                     WHERE category IN ('Photo Gallery', 'Happenings') 
                     OR (embed_link IS NOT NULL AND embed_link != '')
                     ORDER BY created_at DESC LIMIT 8";
$happenings_result = mysqli_query($conn, $happenings_query);

// INCLUDE THE SEPARATED HEADER
include 'header.php'; 
?>

    <div id="postModal" class="hidden fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
        <div class="bg-white w-full max-w-4xl max-h-[90vh] rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col relative animate-in fade-in zoom-in duration-300">
            <button onclick="closeModal()" class="absolute top-6 right-6 z-50 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-transform hover:scale-110 cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>

            <div class="overflow-y-auto">
                <img id="modalImage" src="" class="w-full h-64 md:h-[450px] object-cover hidden" alt="Header">
                <div class="p-8 md:p-14">
                    <span id="modalCategory" class="bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">Category</span>
                    <h2 id="modalTitle" class="text-3xl md:text-5xl font-black text-gray-900 mt-6 mb-4 leading-tight">Title</h2>
                    <p id="modalDate" class="text-gray-400 text-sm mb-10 flex items-center gap-2 italic">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        Date
                    </p>
                    <div id="modalContent" class="text-gray-700 text-lg leading-relaxed space-y-4 whitespace-pre-wrap mb-10"></div>
                    <div id="modalLinkContainer" class="hidden border-t pt-8">
                        <a id="modalLink" href="#" target="_blank" class="inline-flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition shadow-xl shadow-blue-200">
                            Visit Gallery / Video
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <main class="container mx-auto mt-12 px-4">
        <?php if (!empty($special_posts)): ?>
        <section class="mb-20">
            <div class="flex items-center justify-between mb-8">
                <h2 class="text-xl font-black text-red-600 uppercase tracking-[0.3em] flex items-center gap-2">
                    <span class="w-5 h-5 bg-red-600 rounded-full animate-pulse"></span> Featured Updates
                </h2>
                <div class="flex gap-2">
                    <button onclick="moveCarousel('prev')" class="p-3 rounded-full border hover:bg-white transition shadow-sm">←</button>
                    <button onclick="moveCarousel('next')" class="p-3 rounded-full border hover:bg-white transition shadow-sm">→</button>
                </div>
            </div>
            
            <div id="carousel" class="carousel-container flex overflow-x-auto snap-x snap-mandatory gap-6 scroll-smooth">
                <?php foreach ($special_posts as $post): ?>
                <div class="min-w-full snap-center">
                    <div class="bg-blue-950 rounded-[3rem] overflow-hidden flex flex-col md:flex-row text-white border-[6px] border-white shadow-2xl">
                        <?php if(!empty($post['image_path'])): ?>
                            <div class="md:w-1/2 h-80 md:h-auto"><img src="uploads/<?php echo $post['image_path']; ?>" class="w-full h-full object-cover"></div>
                        <?php endif; ?>
                        <div class="p-10 md:p-16 flex flex-col justify-center <?php echo !empty($post['image_path']) ? 'md:w-1/2' : 'w-full'; ?>">
                            <span class="text-yellow-400 font-bold text-xs uppercase mb-4"><?php echo $post['category']; ?></span>
                            <h2 class="text-4xl md:text-6xl font-black mb-6 leading-tight"><?php echo htmlspecialchars($post['title']); ?></h2>
                            <p class="text-blue-100/70 text-lg line-clamp-2 mb-10"><?php echo htmlspecialchars($post['content']); ?></p>
                            <button onclick='openModal(<?php echo json_encode($post); ?>)' class="w-fit bg-white text-blue-900 px-10 py-4 rounded-2xl font-black hover:bg-yellow-400 transition-all active:scale-95">Read Full Story</button>
                        </div>
                    </div>
                </div>
                <?php endforeach; ?>
            </div>
        </section>
        <?php endif; ?>

        <div class="flex items-end justify-between mb-10">
            <h2 class="text-4xl font-black text-gray-900 tracking-tight">Latest Updates</h2>
            <p class="text-gray-400 font-medium">Recently published</p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-24">
            <?php while($row = mysqli_fetch_assoc($result)): ?>
            <div class="bg-white rounded-[2.5rem] border border-gray-100 p-4 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">
                <div class="relative h-64 rounded-[2rem] overflow-hidden mb-6">
                    <div class="absolute top-4 left-4 z-10 bg-blue-600 text-white px-4 py-1.5 text-[10px] font-black uppercase rounded-full shadow-lg">
                        <?php echo $row['category']; ?>
                    </div>
                    <?php if(!empty($row['image_path'])): ?>
                        <img src="uploads/<?php echo $row['image_path']; ?>" class="w-full h-full object-cover group-hover:scale-110 transition duration-700">
                    <?php else: ?>
                        <div class="w-full h-full bg-gray-100 flex items-center justify-center text-gray-300 italic">No Image</div>
                    <?php endif; ?>
                </div>
                <div class="px-4 pb-6">
                    <h3 class="text-2xl font-bold mb-4 text-gray-900 line-clamp-2"><?php echo htmlspecialchars($row['title']); ?></h3>
                    <p class="text-gray-500 text-sm mb-8 line-clamp-3 leading-relaxed"><?php echo htmlspecialchars($row['content']); ?></p>
                    <div class="flex justify-between items-center">
                        <span class="text-xs font-bold text-gray-300"><?php echo date('M d, Y', strtotime($row['created_at'])); ?></span>
                        <button onclick='openModal(<?php echo json_encode($row); ?>)' class="text-blue-600 font-black text-sm hover:underline underline-offset-8">Read More</button>
                    </div>
                </div>
            </div>
            <?php endwhile; ?>
        </div>

        <section class="mb-32">
            <div class="bg-blue-100 rounded-[4rem] p-10 md:p-20">
                <div class="max-w-2xl mb-12">
                    <h2 class="text-5xl font-black text-blue-900 mb-4 tracking-tighter">Happenings at CCS</h2>
                    <p class="text-blue-700/60 text-xl font-medium">Explore the vibrant student life, events, and galleries.</p>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <?php while($happen = mysqli_fetch_assoc($happenings_result)): ?>
                        
                        <?php if(!empty($happen['embed_link'])): ?>
                            <div class="bg-white rounded-[1.5rem] overflow-hidden shadow-xl border border-gray-200 h-fit">
                                <div class="p-4 flex items-center gap-3 border-b border-gray-100 bg-gray-50/50">
                                    <div class="w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center text-white font-bold text-xs">CCS</div>
                                    <div>
                                        <h4 class="font-bold text-gray-900 text-sm leading-tight line-clamp-1"><?php echo htmlspecialchars($happen['title']); ?></h4>
                                        <p class="text-xs text-gray-500"><?php echo date('F d, Y', strtotime($happen['created_at'])); ?></p>
                                    </div>
                                </div>

                                <div class="w-full overflow-hidden bg-gray-100 flex justify-center items-center">
                                    <style> iframe { width: 100% !important; border: none; overflow: hidden; } </style>
                                    <?php echo $happen['embed_link']; ?>
                                </div>

                                </div>

                        <?php else: ?>
                            <div class="group relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-xl bg-gray-200">
                                <?php if(!empty($happen['image_path'])): ?>
                                    <img src="uploads/<?php echo $happen['image_path']; ?>" class="w-full h-full object-cover group-hover:scale-110 transition duration-700">
                                <?php endif; ?>

                                <div class="absolute inset-0 bg-gradient-to-t from-blue-900 via-blue-900/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
                                
                                <div class="absolute inset-0 p-8 flex flex-col justify-end">
                                    <h4 class="text-white font-bold text-xl mb-4 leading-tight"><?php echo htmlspecialchars($happen['title']); ?></h4>
                                    <button onclick='openModal(<?php echo json_encode($happen); ?>)' class="w-fit bg-yellow-400 text-blue-950 text-xs font-black py-3 px-6 rounded-xl hover:scale-105 transition active:scale-95 shadow-lg">
                                        Read Info
                                    </button>
                                </div>
                            </div>
                        <?php endif; ?>

                    <?php endwhile; ?>
                </div>
            </div>
        </section>
    </main>

    <script>
        function openModal(post) {
            const modal = document.getElementById('postModal');
            const img = document.getElementById('modalImage');
            const linkContainer = document.getElementById('modalLinkContainer');
            const linkBtn = document.getElementById('modalLink');
            
            document.getElementById('modalTitle').innerText = post.title;
            document.getElementById('modalCategory').innerText = post.category;
            document.getElementById('modalDate').innerHTML = "Published on " + post.created_at;
            document.getElementById('modalContent').innerText = post.content;

            if(post.image_path) {
                img.src = 'uploads/' + post.image_path;
                img.classList.remove('hidden');
            } else { img.classList.add('hidden'); }

            if(post.embed_link && post.embed_link.trim() !== "") {
                // If the link is an iframe code, we don't want to set href
                // We'll just hide the button for embedded posts in the modal for now
                linkContainer.classList.add('hidden'); 
            } else { linkContainer.classList.add('hidden'); }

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

        window.onclick = function(e) { if (e.target.id == 'postModal') closeModal(); }

        function moveCarousel(dir) {
            const c = document.getElementById('carousel');
            const w = c.clientWidth;
            c.scrollBy({ left: dir === 'next' ? w + 24 : -(w + 24), behavior: 'smooth' });
        }
    </script>
</body>
</html>