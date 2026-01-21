// Admin Dashboard - Load statistics and recent activity
document.addEventListener('DOMContentLoaded', async function() {
    requireAuth();
    await loadDashboardData();
});

async function loadDashboardData() {
    try {
        const response = await authenticatedFetch('/api/dashboard/stats');
        
        if (!response.ok) {
            throw new Error('Failed to fetch dashboard data');
        }
        
        const data = await response.json();
        
        // Update statistics
        document.getElementById('total-posts').textContent = data.totalPosts || 0;
        document.getElementById('featured-posts').textContent = data.featuredPosts || 0;
        document.getElementById('embed-posts').textContent = data.embedPosts || 0;
        
        // Populate categories
        const categoryList = document.getElementById('category-list');
        categoryList.innerHTML = '';
        (data.categories || []).forEach(cat => {
            const div = document.createElement('div');
            div.className = 'flex items-center justify-between p-4 bg-gray-50 rounded-2xl';
            div.innerHTML = `
                <span class="font-bold text-gray-700 uppercase text-xs tracking-wider">${cat.category || 'Uncategorized'}</span>
                <span class="bg-white px-4 py-1 rounded-full text-blue-600 font-black text-sm shadow-sm border border-gray-100">${cat.count}</span>
            `;
            categoryList.appendChild(div);
        });
        
        // Populate recent activity
        const recentActivity = document.getElementById('recent-activity');
        recentActivity.innerHTML = '';
        (data.recentPosts || []).forEach(post => {
            const div = document.createElement('div');
            div.className = 'flex items-start gap-4';
            const postDate = new Date(post.created_at);
            const formattedDate = postDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
            div.innerHTML = `
                <div class="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
                <div>
                    <h5 class="font-bold text-gray-800 text-sm line-clamp-1">${escapeHtml(post.title)}</h5>
                    <p class="text-[10px] text-gray-400 uppercase font-bold">${formattedDate} • ${post.category}</p>
                </div>
            `;
            recentActivity.appendChild(div);
        });
        
    } catch (error) {
        console.error('Error loading dashboard data:', error);
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
