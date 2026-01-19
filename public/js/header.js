// Header - Check authentication and update navigation
document.addEventListener('DOMContentLoaded', function() {
    updateAuthLinks();
});

function updateAuthLinks() {
    const authLinks = document.getElementById('auth-links');
    const isLoggedIn = checkAuth();
    
    if (isLoggedIn) {
        authLinks.innerHTML = `
            <a href="/admin.html" class="hover:text-blue-300 transition">Dashboard</a>
            <a href="#" onclick="logout()" class="bg-red-500 text-white px-5 py-2.5 rounded-xl hover:bg-red-600 transition shadow-lg">Logout</a>
        `;
    } else {
        authLinks.innerHTML = `
            <a href="/adminlogin.html" class="bg-white text-blue-900 px-5 py-2.5 rounded-xl hover:bg-yellow-400 transition shadow-lg">Admin Login</a>
        `;
    }
}

function checkAuth() {
    // Check if user has auth token
    const token = localStorage.getItem('authToken');
    return token !== null && token !== '';
}

async function logout() {
    try {
        await fetch('/api/auth/logout', {
            method: 'POST'
        });
    } catch (error) {
        console.error('Logout error:', error);
    }
    
    localStorage.removeItem('authToken');
    window.location.href = '/adminlogin.html';
}
