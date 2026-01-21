// Manage Posts page
document.addEventListener('DOMContentLoaded', function() {
    requireAuth();
    loadPosts();
    
    // Setup filter form
    const filterForm = document.getElementById('filter-form');
    filterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        loadPosts();
    });
    
    // Setup clear filters button
    document.getElementById('clear-filters').addEventListener('click', clearFilters);
});

async function loadPosts() {
    const category = document.getElementById('category-filter').value;
    const date = document.getElementById('date-filter').value;
    
    // Show/hide clear button
    const clearBtn = document.getElementById('clear-filters');
    if (category || date) {
        clearBtn.classList.remove('hidden');
    } else {
        clearBtn.classList.add('hidden');
    }
    
    try {
        let url = '/api/posts?';
        if (category) url += `category=${encodeURIComponent(category)}&`;
        if (date) url += `date=${encodeURIComponent(date)}&`;
        
        const response = await fetch(url);
        const posts = await response.json();
        
        const tableBody = document.getElementById('posts-table');
        const noResults = document.getElementById('no-results');
        
        if (posts.length === 0) {
            tableBody.innerHTML = '';
            noResults.classList.remove('hidden');
        } else {
            noResults.classList.add('hidden');
            renderPosts(posts);
        }
        
    } catch (error) {
        console.error('Error loading posts:', error);
        alert('Failed to load posts');
    }
}

function renderPosts(posts) {
    const tableBody = document.getElementById('posts-table');
    tableBody.innerHTML = '';
    
    posts.forEach(post => {
        const row = document.createElement('tr');
        row.className = 'hover:bg-gray-50/50 transition group';
        
        // Status column
        const statusIcon = post.is_special ? 
            '<span title="Special Announcement" class="text-yellow-500 text-lg"><i class="fas fa-star"></i></span>' :
            '<span class="text-gray-200"><i class="far fa-circle text-xs"></i></span>';
        
        // Preview column
        let previewHtml = '';
        if (post.embed_link && post.embed_link.trim() !== '') {
            previewHtml = `
                <div class="w-16 h-16 bg-blue-100 rounded-lg flex flex-col items-center justify-center text-blue-600 shadow-inner">
                    <i class="fas fa-code text-lg"></i>
                    <span class="text-[8px] font-bold uppercase mt-1">Embed</span>
                </div>
            `;
        } else if (post.image_path) {
            previewHtml = `<img src="/uploads/${post.image_path}" class="w-16 h-16 object-cover rounded-lg shadow-sm group-hover:scale-105 transition">`;
        } else {
            previewHtml = `<div class="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-[10px] text-gray-400 border border-dashed">No Media</div>`;
        }
        
        // Post date
        const postDate = new Date(post.created_at);
        const formattedDate = postDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        
        // Live link badge
        const liveLinkBadge = (post.embed_link && post.embed_link.trim() !== '') ? 
            '<span class="text-[9px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-bold uppercase tracking-tighter">Live Link</span>' : '';
        
        row.innerHTML = `
            <td class="py-4 px-6 text-center">${statusIcon}</td>
            <td class="py-4 px-6">${previewHtml}</td>
            <td class="py-4 px-6">
                <div class="font-bold text-gray-800 line-clamp-1">${escapeHtml(post.title)}</div>
                <div class="flex items-center gap-2 mt-1">
                    <span class="text-[10px] text-gray-400 flex items-center gap-1">
                        <i class="far fa-calendar-alt"></i> ${formattedDate}
                    </span>
                    ${liveLinkBadge}
                </div>
            </td>
            <td class="py-4 px-6 text-sm">
                <span class="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-wider">
                    ${post.category || 'UNCATEGORIZED'}
                </span>
            </td>
            <td class="py-4 px-6 text-center">
                <div class="flex justify-center items-center gap-3">
                    <a href="/editpost.html?id=${post.id}" class="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition">
                        <i class="fas fa-edit text-sm"></i>
                    </a>
                    <button onclick="deletePost(${post.id})" class="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition">
                        <i class="fas fa-trash-alt text-sm"></i>
                    </button>
                </div>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

async function deletePost(postId) {
    if (!confirm('Permanently delete this post?')) {
        return;
    }
    
    try {
        const response = await authenticatedFetch(`/api/posts/${postId}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            alert('Post deleted successfully!');
            loadPosts();
        } else {
            alert('Failed to delete post');
        }
    } catch (error) {
        console.error('Error deleting post:', error);
        alert('Failed to delete post');
    }
}

function clearFilters() {
    document.getElementById('category-filter').value = '';
    document.getElementById('date-filter').value = '';
    loadPosts();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
