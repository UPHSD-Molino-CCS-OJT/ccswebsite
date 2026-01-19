// Header component loader for public pages
async function loadHeader() {
    const headerContainer = document.getElementById('header-container');
    
    if (!headerContainer) {
        return;
    }
    
    try {
        const response = await fetch('/html/components/header.html');
        const html = await response.text();
        headerContainer.innerHTML = html;
        
        // Update auth links after header is loaded
        updateHeaderAuthLinks();
        
    } catch (error) {
        console.error('Error loading header:', error);
    }
}

function updateHeaderAuthLinks() {
    const authLinks = document.getElementById('auth-links');
    if (!authLinks) return;
    
    const isLoggedIn = checkAuth();
    
    if (isLoggedIn) {
        authLinks.innerHTML = `
            <a href="/admindashboard.html" class="hover:text-blue-300 transition">Dashboard</a>
            <a href="#" id="header-logout-btn" class="bg-red-500 text-white px-5 py-2.5 rounded-xl hover:bg-red-600 transition shadow-lg">Logout</a>
        `;
        
        // Setup logout handler
        const logoutBtn = document.getElementById('header-logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', handleHeaderLogout);
        }
    } else {
        authLinks.innerHTML = `
            <a href="/adminlogin.html" class="bg-white text-blue-900 px-5 py-2.5 rounded-xl hover:bg-yellow-400 transition shadow-lg">Admin Login</a>
        `;
    }
}

function checkAuth() {
    const token = localStorage.getItem('authToken');
    return token !== null && token !== '';
}

async function handleHeaderLogout(e) {
    e.preventDefault();
    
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

// Auto-load header when DOM is ready
if (document.getElementById('header-container')) {
    document.addEventListener('DOMContentLoaded', loadHeader);
}
