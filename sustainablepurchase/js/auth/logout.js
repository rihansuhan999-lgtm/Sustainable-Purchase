/**
 * Logout Module
 * @description Handles user logout functionality
 */

const Logout = {
    // Initialize logout module
    init: function() {
        this.bindLogoutButtons();
    },
    
    // Bind logout buttons
    bindLogoutButtons: function() {
        const logoutBtns = document.querySelectorAll('.logout-btn');
        logoutBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleLogout(e));
        });
    },
    
    // Handle logout
    handleLogout: async function(e) {
        e.preventDefault();
        
        // Show confirmation dialog
        const confirmed = confirm('Are you sure you want to logout?');
        if (!confirmed) return;
        
        try {
            const response = await fetch(Config.getApiUrl('/auth/logout.php'), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            const data = await response.json();
            
            if (data.success) {
                // Clear local storage
                this.clearUserData();
                
                // Show success message
                App.showToast('Success!', 'Logged out successfully', 'success');
                
                // Redirect to home page
                setTimeout(() => {
                    window.location.href = '/sustainable-site/index.php';
                }, 1000);
            } else {
                App.showToast('Error!', 'Logout failed', 'error');
            }
        } catch (error) {
            console.error('Logout error:', error);
            App.showToast('Error!', 'Network error', 'error');
        }
    },
    
    // Clear user data from storage
    clearUserData: function() {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        sessionStorage.clear();
    }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => Logout.init());