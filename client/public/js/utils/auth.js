// Authentication utilities
function getAuthToken() {
    return localStorage.getItem('authToken');
}

function isAuthenticated() {
    return !!getAuthToken();
}

function getAuthHeaders() {
    const token = getAuthToken();
    return token ? {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
    } : {
        'Content-Type': 'application/json'
    };
}

async function authenticatedFetch(url, options = {}) {
    const token = getAuthToken();
    
    if (!token) {
        window.location.href = '/adminlogin.html';
        throw new Error('No authentication token');
    }
    
    const headers = options.headers || {};
    
    // Only add Content-Type if not FormData
    if (!(options.body instanceof FormData)) {
        headers['Content-Type'] = 'application/json';
    }
    
    headers['Authorization'] = `Bearer ${token}`;
    
    const response = await fetch(url, {
        ...options,
        headers
    });
    
    // If unauthorized, redirect to login
    if (response.status === 401) {
        localStorage.removeItem('authToken');
        window.location.href = '/adminlogin.html';
        throw new Error('Unauthorized');
    }
    
    return response;
}

// Check auth on admin pages
function requireAuth() {
    if (!isAuthenticated()) {
        window.location.href = '/adminlogin.html';
    }
}
