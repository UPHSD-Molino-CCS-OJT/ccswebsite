// Edit Post page
document.addEventListener('DOMContentLoaded', async function() {
    requireAuth();
    
    // Get post ID from URL query parameter
    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get('id');
    
    if (!postId) {
        alert('No post ID provided');
        window.location.href = '/manageposts.html';
        return;
    }
    
    document.getElementById('post-id').value = postId;
    
    // Load post data
    await loadPostData(postId);
    
    // Setup form submission
    const form = document.getElementById('edit-post-form');
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        await updatePost();
    });
});

async function loadPostData(postId) {
    try {
        const response = await fetch(`/api/posts/${postId}`);
        const post = await response.json();
        
        if (!response.ok) {
            throw new Error('Failed to load post');
        }
        
        // Populate form fields
        document.getElementById('title').value = post.title || '';
        document.getElementById('category').value = post.category || 'Announcement';
        document.getElementById('embed_link').value = post.embed_link || '';
        document.getElementById('content').value = post.content || '';
        document.getElementById('is_special').checked = post.is_special == 1;
        
        // Show current image if exists
        if (post.image_path) {
            document.getElementById('current-image').src = `/uploads/${post.image_path}`;
            document.getElementById('current-image-container').classList.remove('hidden');
        }
        
    } catch (error) {
        console.error('Error loading post:', error);
        alert('Failed to load post data');
        window.location.href = '/manageposts.html';
    }
}

async function updatePost() {
    const postId = document.getElementById('post-id').value;
    const formData = new FormData(document.getElementById('edit-post-form'));
    
    try {
        const response = await authenticatedFetch(`/api/posts/${postId}`, {
            method: 'PUT',
            body: formData
        });
        
        const result = await response.json();
        
        if (response.ok) {
            alert('Post updated successfully!');
            window.location.href = '/manageposts.html';
        } else {
            alert('Error: ' + result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to update post');
    }
}
