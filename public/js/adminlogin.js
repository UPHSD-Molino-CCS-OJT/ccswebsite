// Admin Login page
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('login-form');
    const errorMessage = document.getElementById('error-message');
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const username = form.querySelector('[name="username"]').value;
        const password = form.querySelector('[name="password"]').value;
        
        // Hide previous error
        errorMessage.classList.add('hidden');
        
        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });
            
            const result = await response.json();
            
            if (response.ok) {
                // Store token or session info if needed
                localStorage.setItem('authToken', result.token);
                window.location.href = '/admindashboard.html';
            } else {
                errorMessage.textContent = result.message || 'Invalid credentials';
                errorMessage.classList.remove('hidden');
            }
        } catch (error) {
            console.error('Error:', error);
            errorMessage.textContent = 'Login failed. Please try again.';
            errorMessage.classList.remove('hidden');
        }
    });
});
