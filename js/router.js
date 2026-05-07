// Simple router for page protection
const protectedRoutes = ['dashboard.html'];

function checkRouteProtection() {
    const currentPage = window.location.pathname.split('/').pop();
    
    if (protectedRoutes.includes(currentPage)) {
        const isAuthenticated = localStorage.getItem('currentUser') !== null;
        
        if (!isAuthenticated) {
            window.location.href = 'login.html';
        }
    }
}

// Run on page load
checkRouteProtection();