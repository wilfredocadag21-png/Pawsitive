// Check if user is logged in
function checkAuthentication() {
    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');
    
    if (!token || !userId) {
        // User is not logged in - redirect to login page
        window.location.href = 'login.html';
    }
}

// Run check when page loads
document.addEventListener('DOMContentLoaded', checkAuthentication);
