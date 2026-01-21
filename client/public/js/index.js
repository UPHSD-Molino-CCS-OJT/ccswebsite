// Index/Home page - Load all posts sections
document.addEventListener('DOMContentLoaded', async function() {
    await loadHomePosts();
});

async function loadHomePosts() {
    try {
        const response = await fetch('/api/posts/home');
        const data = await response.json();
        
        // Load featured posts
        if (data.featured && data.featured.length > 0) {
            loadFeaturedPosts(data.featured);
        }
        
        // Load latest posts
        if (data.latest && data.latest.length > 0) {
            loadLatestPosts(data.latest);
        }
        
        // Load happenings
        if (data.happenings && data.happenings.length > 0) {
            loadHappenings(data.happenings);
        }
        
    } catch (error) {
        console.error('Error loading home posts:', error);
    }
}

function loadFeaturedPosts(posts) {
    const featuredSection = document.getElementById('featured-section');
    const carousel = document.getElementById('carousel');
    
    featuredSection.classList.remove('hidden');
    
    posts.forEach(post => {
        const slide = document.createElement('div');
        slide.className = 'min-w-full snap-center';
        
        const imageHtml = post.image_path ? 
            `<div class="md:w-1/2 h-80 md:h-auto"><img src="/uploads/${post.image_path}" class="w-full h-full object-cover"></div>` : '';
        
        const widthClass = post.image_path ? 'md:w-1/2' : 'w-full';
        
        slide.innerHTML = `
            <div class="bg-blue-950 rounded-[3rem] overflow-hidden flex flex-col md:flex-row text-white border-[6px] border-white shadow-2xl">
                ${imageHtml}
                <div class="p-10 md:p-16 flex flex-col justify-center ${widthClass}">
                    <span class="text-yellow-400 font-bold text-xs uppercase mb-4">${post.category}</span>
                    <h2 class="text-4xl md:text-6xl font-black mb-6 leading-tight">${escapeHtml(post.title)}</h2>
                    <p class="text-blue-100/70 text-lg line-clamp-2 mb-10">${escapeHtml(post.content)}</p>
                    <button onclick='openModal(${JSON.stringify(post)})' class="w-fit bg-white text-blue-900 px-10 py-4 rounded-2xl font-black hover:bg-yellow-400 transition-all active:scale-95">Read Full Story</button>
                </div>
            </div>
        `;
        
        carousel.appendChild(slide);
    });
}

function loadLatestPosts(posts) {
    const latestContainer = document.getElementById('latest-posts');
    
    posts.forEach(post => {
        const postCard = document.createElement('div');
        postCard.className = 'bg-white rounded-[2.5rem] border border-gray-100 p-4 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group';
        
        const imageHtml = post.image_path ? 
            `<img src="/uploads/${post.image_path}" class="w-full h-full object-cover group-hover:scale-110 transition duration-700">` :
            `<div class="w-full h-full bg-gray-100 flex items-center justify-center text-gray-300 italic">No Image</div>`;
        
        const postDate = new Date(post.created_at);
        const formattedDate = postDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        
        postCard.innerHTML = `
            <div class="relative h-64 rounded-[2rem] overflow-hidden mb-6">
                <div class="absolute top-4 left-4 z-10 bg-blue-600 text-white px-4 py-1.5 text-[10px] font-black uppercase rounded-full shadow-lg">
                    ${post.category}
                </div>
                ${imageHtml}
            </div>
            <div class="px-4 pb-6">
                <h3 class="text-2xl font-bold mb-4 text-gray-900 line-clamp-2">${escapeHtml(post.title)}</h3>
                <p class="text-gray-500 text-sm mb-8 line-clamp-3 leading-relaxed">${escapeHtml(post.content)}</p>
                <div class="flex justify-between items-center">
                    <span class="text-xs font-bold text-gray-300">${formattedDate}</span>
                    <button onclick='openModal(${JSON.stringify(post)})' class="text-blue-600 font-black text-sm hover:underline underline-offset-8">Read More</button>
                </div>
            </div>
        `;
        
        latestContainer.appendChild(postCard);
    });
}

function loadHappenings(posts) {
    const happeningsGrid = document.getElementById('happenings-grid');
    
    posts.forEach(post => {
        const card = document.createElement('div');
        
        if (post.embed_link && post.embed_link.trim() !== '') {
            // Embed card
            const postDate = new Date(post.created_at);
            const formattedDate = postDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
            
            card.className = 'bg-white rounded-[1.5rem] overflow-hidden shadow-xl border border-gray-200 h-fit';
            card.innerHTML = `
                <div class="p-4 flex items-center gap-3 border-b border-gray-100 bg-gray-50/50">
                    <div class="w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center text-white font-bold text-xs">CCS</div>
                    <div>
                        <h4 class="font-bold text-gray-900 text-sm leading-tight line-clamp-1">${escapeHtml(post.title)}</h4>
                        <p class="text-xs text-gray-500">${formattedDate}</p>
                    </div>
                </div>
                <div class="w-full overflow-hidden bg-gray-100 flex justify-center items-center">
                    <style> iframe { width: 100% !important; border: none; overflow: hidden; } </style>
                    ${post.embed_link}
                </div>
            `;
        } else {
            // Image card
            card.className = 'group relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-xl bg-gray-200';
            
            const imageHtml = post.image_path ? 
                `<img src="/uploads/${post.image_path}" class="w-full h-full object-cover group-hover:scale-110 transition duration-700">` : '';
            
            card.innerHTML = `
                ${imageHtml}
                <div class="absolute inset-0 bg-gradient-to-t from-blue-900 via-blue-900/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
                <div class="absolute inset-0 p-8 flex flex-col justify-end">
                    <h4 class="text-white font-bold text-xl mb-4 leading-tight">${escapeHtml(post.title)}</h4>
                    <button onclick='openModal(${JSON.stringify(post)})' class="w-fit bg-yellow-400 text-blue-950 text-xs font-black py-3 px-6 rounded-xl hover:scale-105 transition active:scale-95 shadow-lg">
                        Read Info
                    </button>
                </div>
            `;
        }
        
        happeningsGrid.appendChild(card);
    });
}

function openModal(post) {
    const modal = document.getElementById('postModal');
    const img = document.getElementById('modalImage');
    const linkContainer = document.getElementById('modalLinkContainer');
    
    document.getElementById('modalTitle').innerText = post.title;
    document.getElementById('modalCategory').innerText = post.category;
    document.getElementById('modalDate').innerHTML = "Published on " + post.created_at;
    document.getElementById('modalContent').innerText = post.content;

    if(post.image_path) {
        img.src = '/uploads/' + post.image_path;
        img.classList.remove('hidden');
    } else { 
        img.classList.add('hidden'); 
    }

    linkContainer.classList.add('hidden');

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

window.onclick = function(e) { 
    if (e.target.id == 'postModal') closeModal(); 
}

function moveCarousel(dir) {
    const c = document.getElementById('carousel');
    const w = c.clientWidth;
    c.scrollBy({ left: dir === 'next' ? w + 24 : -(w + 24), behavior: 'smooth' });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
