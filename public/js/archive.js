// Archive page - Load posts grouped by year
document.addEventListener('DOMContentLoaded', async function() {
    await loadArchivePosts();
});

async function loadArchivePosts() {
    try {
        const response = await fetch('/api/posts/archive');
        const data = await response.json();
        
        const archiveContent = document.getElementById('archive-content');
        
        if (data.years.length === 0) {
            archiveContent.innerHTML = `
                <div class="text-center py-32 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
                    <p class="text-gray-400 font-bold text-xl uppercase tracking-widest text-center">No archived posts found</p>
                </div>
            `;
            return;
        }
        
        data.years.forEach(yearData => {
            const section = document.createElement('section');
            section.className = 'mb-16';
            
            section.innerHTML = `
                <div class="flex items-center gap-6 mb-8">
                    <h3 class="text-3xl font-black text-blue-900">${yearData.year}</h3>
                    <div class="flex-1 h-px bg-gradient-to-r from-gray-200 to-transparent"></div>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    ${yearData.posts.map(post => createPostCard(post)).join('')}
                </div>
            `;
            
            archiveContent.appendChild(section);
        });
        
    } catch (error) {
        console.error('Error loading archive:', error);
    }
}

function createPostCard(post) {
    const postDate = new Date(post.created_at);
    const formattedDate = postDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    
    let mediaHtml = '';
    if (post.embed_link && post.embed_link.trim() !== '') {
        mediaHtml = `
            <div class="w-full h-full opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none scale-110 origin-center">
                <style> iframe { width: 100% !important; height: 100% !important; border: none; } </style>
                ${post.embed_link}
            </div>
            <div class="absolute inset-0 bg-black/20 flex items-center justify-center">
                <div class="bg-white/20 backdrop-blur-md p-3 rounded-full text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </div>
            </div>
        `;
    } else if (post.image_path) {
        mediaHtml = `<img src="/uploads/${post.image_path}" class="w-full h-full object-cover group-hover:scale-110 transition duration-500" alt="${escapeHtml(post.title)}">`;
    } else {
        mediaHtml = `<div class="w-full h-full flex items-center justify-center text-gray-300 bg-gray-50 uppercase text-[10px] font-bold tracking-widest">No Media</div>`;
    }
    
    return `
        <div class="bg-white rounded-[2rem] border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col">
            <div class="relative h-48 bg-gray-900 overflow-hidden">
                ${mediaHtml}
                <div class="absolute top-3 left-3 bg-blue-600 text-white px-3 py-1 rounded-full text-[9px] font-black uppercase shadow-lg">
                    ${escapeHtml(post.category)}
                </div>
            </div>
            
            <div class="p-6 flex flex-col flex-1">
                <h4 class="font-bold text-gray-800 mb-2 line-clamp-2 leading-tight group-hover:text-blue-700 transition-colors">${escapeHtml(post.title)}</h4>
                <p class="text-[11px] text-gray-400 mb-4">${formattedDate}</p>
                
                <button onclick='openModal(${JSON.stringify(post)})' class="mt-auto w-full py-3 bg-gray-900 text-white rounded-xl text-[10px] font-black tracking-widest hover:bg-blue-700 transition-all active:scale-95">
                    OPEN POST
                </button>
            </div>
        </div>
    `;
}

function openModal(post) {
    const modal = document.getElementById('postModal');
    const img = document.getElementById('modalImage');
    const embed = document.getElementById('modalEmbed');
    
    document.getElementById('modalTitle').innerText = post.title;
    document.getElementById('modalCategory').innerText = post.category;
    document.getElementById('modalDate').innerText = "Published on " + post.created_at;
    document.getElementById('modalContent').innerText = post.content;

    // Reset display
    img.classList.add('hidden');
    embed.classList.add('hidden');
    embed.innerHTML = "";

    if(post.embed_link && post.embed_link.trim() !== "") {
        embed.innerHTML = post.embed_link;
        embed.classList.remove('hidden');
    } else if(post.image_path) {
        img.src = '/uploads/' + post.image_path;
        img.classList.remove('hidden');
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('postModal');
    const embed = document.getElementById('modalEmbed');
    embed.innerHTML = ""; // Stop video from playing in background
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = 'auto';
}

window.onclick = function(e) {
    if (e.target.id == 'postModal') closeModal();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
