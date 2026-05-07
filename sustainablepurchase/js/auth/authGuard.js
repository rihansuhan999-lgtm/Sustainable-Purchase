/**
 * Auth Guard Module
 * @description Protects routes that require authentication
 */

const AuthGuard = {
    // Protected routes
    protectedRoutes: [
        '/dashboard.php',
        '/profile.php',
        '/rewards.php'
    ],
    
    // Initialize auth guard
    init: function() {
        this.checkAuth();
        this.setupAuthListener();
    },
    
    // Check authentication
    checkAuth: function() {
        const currentPath = window.location.pathname;
        const isProtected = this.isProtectedRoute(currentPath);
        
        if (isProtected && !this.isAuthenticated()) {
            this.redirectToLogin();
            return false;
        }
        
        if (this.isAuthenticated()) {
            this.updateUIForAuth();
        }
        
        return true;
    },
    
    // Check if route is protected
    isProtectedRoute: function(path) {
        return this.protectedRoutes.some(route => path.includes(route));
    },
    
    // Check if user is authenticated
    isAuthenticated: function() {
        // Check for session storage or localStorage
        const token = localStorage.getItem('token') || sessionStorage.getItem('token');
        const user = localStorage.getItem('user') || sessionStorage.getItem('user');
        
        // Validate token (you might want to check expiry)
        return !!(token && user);
    },
    
    // Get current user
    getCurrentUser: function() {
        const userData = localStorage.getItem('user') || sessionStorage.getItem('user');
        if (userData) {
            try {
                return JSON.parse(userData);
            } catch (e) {
                return null;
            }
        }
        return null;
    },
    
    // Redirect to login
    redirectToLogin: function() {
        const currentUrl = encodeURIComponent(window.location.href);
        window.location.href = `/sustainable-site/login.php?redirect=${currentUrl}`;
    },
    
    // Update UI based on auth status
    updateUIForAuth: function() {
        const user = this.getCurrentUser();
        if (!user) return;
        
        // Update navbar user info
        const userMenu = document.querySelector('.navbar-user');
        if (userMenu) {
            const loginLink = userMenu.querySelector('a[href*="login"]');
            const registerLink = userMenu.querySelector('a[href*="register"]');
            
            if (loginLink && registerLink) {
                userMenu.innerHTML = `
                    <span>Welcome, ${user.full_name || user.username}!</span>
                    <a href="/sustainable-site/dashboard.php" class="btn btn-secondary">Dashboard</a>
                    <a href="/sustainable-site/logout.php" class="btn btn-danger logout-btn">Logout</a>
                `;
            }
        }
        
        // Update points display
        this.updatePointsDisplay(user);
    },
    
    // Update points display
    updatePointsDisplay: function(user) {
        const pointsElements = document.querySelectorAll('.user-points');
        pointsElements.forEach(el => {
            el.textContent = user.points || 0;
        });
    },
    
    // Setup auth state listener
    setupAuthListener: function() {
        window.addEventListener('storage', (e) => {
            if (e.key === 'token' || e.key === 'user') {
                this.checkAuth();
            }
        });
    },
    
    // Refresh token (if needed)
    refreshToken: async function() {
        const token = localStorage.getItem('token');
        if (!token) return false;
        
        try {
            const response = await fetch(Config.getApiUrl('/auth/refresh-token.php'), {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            
            const data = await response.json();
            
            if (data.success && data.token) {
                localStorage.setItem('token', data.token);
                return true;
            }
        } catch (error) {
            console.error('Token refresh error:', error);
        }
        
        return false;
    }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => AuthGuard.init());