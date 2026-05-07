/**
 * Sustainable Product Finder - Main Application Entry Point
 * @version 1.0.0
 * @description Core application initialization and global event handling
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all modules
    App.init();
});

// Main App object
const App = {
    // Configuration
    config: {
        apiBaseUrl: '/sustainable-site/api',
        debug: true,
        version: '1.0.0'
    },
    
    // Initialize application
    init: function() {
        console.log('Application initialized', this.config);
        
        // Initialize components
        this.initNavbar();
        this.initAlerts();
        this.initForms();
        this.initModals();
        
        // Load page-specific modules
        this.loadPageModules();
    },
    
    // Initialize navbar functionality
    initNavbar: function() {
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', function() {
                document.querySelector('.navbar-menu').classList.toggle('active');
            });
        }
    },
    
    // Initialize alert messages
    initAlerts: function() {
        const alerts = document.querySelectorAll('.alert');
        alerts.forEach(alert => {
            setTimeout(() => {
                alert.style.opacity = '0';
                setTimeout(() => alert.remove(), 300);
            }, 5000);
        });
    },
    
    // Initialize form handling
    initForms: function() {
        const forms = document.querySelectorAll('form[data-ajax]');
        forms.forEach(form => {
            form.addEventListener('submit', this.handleAjaxSubmit);
        });
    },
    
    // Initialize modals
    initModals: function() {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            const closeBtn = modal.querySelector('.close');
            if (closeBtn) {
                closeBtn.addEventListener('click', () => this.closeModal(modal));
            }
        });
    },
    
    // Handle AJAX form submission
    handleAjaxSubmit: async function(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        
        try {
            const response = await fetch(form.action, {
                method: form.method,
                body: formData
            });
            const data = await response.json();
            
            if (data.success) {
                App.showToast('Success!', data.message, 'success');
                if (form.dataset.redirect) {
                    setTimeout(() => {
                        window.location.href = form.dataset.redirect;
                    }, 1500);
                }
            } else {
                App.showToast('Error!', data.error, 'error');
            }
        } catch (error) {
            App.showToast('Error!', 'Something went wrong', 'error');
        }
    },
    
    // Open modal
    openModal: function(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    },
    
    // Close modal
    closeModal: function(modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    },
    
    // Load page-specific modules based on current page
    loadPageModules: function() {
        const path = window.location.pathname;
        
        if (path.includes('products.php')) {
            if (typeof Products !== 'undefined') Products.init();
        } else if (path.includes('compare.php')) {
            if (typeof Compare !== 'undefined') Compare.init();
        } else if (path.includes('rewards.php')) {
            if (typeof Rewards !== 'undefined') Rewards.init();
        } else if (path.includes('dashboard.php')) {
            if (typeof Dashboard !== 'undefined') Dashboard.init();
        } else if (path.includes('learn.php')) {
            if (typeof Learn !== 'undefined') Learn.init();
        }
    },
    
    // Show toast notification
    showToast: function(title, message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <strong>${title}</strong>
            <p>${message}</p>
        `;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
};

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = App;
}