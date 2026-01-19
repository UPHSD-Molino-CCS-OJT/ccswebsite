// Sidebar component loader
async function loadSidebar() {
    const sidebarContainer = document.getElementById('sidebar-container');
    
    if (!sidebarContainer) {
        console.error('Sidebar container not found');
        return;
    }
    
    try {
        const response = await fetch('/html/components/sidebar.html');
        const html = await response.text();
        sidebarContainer.innerHTML = html;
        
        // Highlight active nav item based on current page
        highlightActiveNav();
        
        // Setup logout handler
        setupLogoutHandler();
        
    } catch (error) {
        console.error('Error loading sidebar:', error);
    }
}

function highlightActiveNav() {
    const currentPath = window.location.pathname;
    const navLinks = {
        '/admindashboard.html': 'nav-dashboard',
        '/admin.html': 'nav-create',
        '/manageposts.html': 'nav-manage'
    };
    
    const activeNavId = navLinks[currentPath];
    
    if (activeNavId) {
        const activeLink = document.getElementById(activeNavId);
        if (activeLink) {
            activeLink.classList.remove('text-gray-400', 'hover:text-white');
            activeLink.classList.add('text-blue-400', 'font-bold', 'bg-gray-800/50', 'rounded-lg');
        }
    }
}

function setupLogoutHandler() {
    const logoutBtn = document.getElementById('logout-btn');
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async function(e) {
            e.preventDefault();
            
            if (confirm('Log out of admin session?')) {
                try {
                    await fetch('/api/auth/logout', {
                        method: 'POST'
                    });
                    
                    localStorage.removeItem('authToken');
                    window.location.href = '/adminlogin.html';
                } catch (error) {
                    console.error('Logout error:', error);
                    // Still logout on client side even if server request fails
                    localStorage.removeItem('authToken');
                    window.location.href = '/adminlogin.html';
                }
            }
        });
    }
}

// Auto-load sidebar when DOM is ready
if (document.getElementById('sidebar-container')) {
    document.addEventListener('DOMContentLoaded', loadSidebar);
}
