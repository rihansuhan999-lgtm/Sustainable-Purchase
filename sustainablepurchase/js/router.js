/**
 * Router Module - Handles client-side routing
 * @description Manages page navigation without full page reloads
 */

const Router = {
    // Routes configuration
    routes: {
        '/': 'home',
        '/products': 'products',
        '/compare': 'compare',
        '/rewards': 'rewards',
        '/learn': 'learn',
        '/dashboard': 'dashboard',
        '/profile': 'profile'
    },
    
    // Current route
    currentRoute: null,
    
    // Initialize router
    init: function() {
        window.addEventListener('popstate', () => this.handleRoute());
        this.handleRoute();
        this.bindLinks();
    },
    
    // Handle current route
    handleRoute: function() {
        const path = window.location.pathname;
        const route = this.matchRoute(path);
        
        if (route && this.currentRoute !== route) {
            this.currentRoute = route;
            this.loadPage(route);
        }
    },
    
    // Match route to handler
    matchRoute: function(path) {
        for (const [routePath, handler] of Object.entries(this.routes)) {
            if (path === routePath || path === routePath + '.php') {
                return handler;
            }
        }
        return null;
    },
    
    // Load page content
    loadPage: function(page) {
        const contentDiv = document.getElementById('main-content');
        if (!contentDiv) return;
        
        // Show loading spinner
        contentDiv.innerHTML = '<div class="spinner"></div>';
        
        // Fetch page content
        fetch(`/sustainable-site/pages/${page}.html`)
            .then(response => response.text())
            .then(html => {
                contentDiv.innerHTML = html;
                this.executePageScripts(page);
            })
            .catch(error => {
                console.error('Error loading page:', error);
                contentDiv.innerHTML = '<p>Error loading page. Please refresh.</p>';
            });
    },
    
    // Execute page-specific scripts
    executePageScripts: function(page) {
        switch(page) {
            case 'products':
                if (typeof Products !== 'undefined') Products.init();
                break;
            case 'compare':
                if (typeof Compare !== 'undefined') Compare.init();
                break;
            case 'dashboard':
                if (typeof Dashboard !== 'undefined') Dashboard.init();
                break;
        }
    },
    
    // Bind internal links
    bindLinks: function() {
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a');
            if (link && link.href && link.href.startsWith(window.location.origin)) {
                const path = link.pathname;
                if (this.routes[path] && !link.target) {
                    e.preventDefault();
                    history.pushState(null, '', path);
                    this.handleRoute();
                }
            }
        });
    },
    
    // Navigate to route
    navigate: function(path) {
        history.pushState(null, '', path);
        this.handleRoute();
    }
};

// Initialize router when DOM is ready
document.addEventListener('DOMContentLoaded', () => Router.init());