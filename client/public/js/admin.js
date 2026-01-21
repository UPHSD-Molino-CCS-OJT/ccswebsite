// Admin page - Create new post
document.addEventListener('DOMContentLoaded', function() {
    requireAuth();
    
    const form = document.getElementById('create-post-form');
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData(form);
        
        try {
            const response = await authenticatedFetch('/api/posts', {
                method: 'POST',
                body: formData
            });
            
            const result = await response.json();
            
            if (response.ok) {
                alert('Post published successfully!');
                window.location.href = '/manageposts.html';
            } else {
                alert('Error: ' + result.message);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Failed to publish post');
        }
    });
});
