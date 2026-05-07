/**
 * Navbar Module
 * @description Handles navbar functionality including mobile menu and user dropdown
 */

const Navbar = {
    // DOM Elements
    elements: {
        navbar: null,
        mobileMenuBtn: null,
        navbarMenu: null,
        userDropdown: null,
        searchForm: null
    },
    
    // Initialize navbar
    init: function() {
        this.cacheElements();
        this.bindEvents();
        this.setupStickyNavbar();
        this.setupActiveLink();
    },
    
    // Cache DOM elements
    cacheElements: function() {
        this.elements.navbar = document.querySelector('.navbar');
        this.elements.mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        this.elements.navbarMenu = document.querySelector('.navbar-menu');
        this.elements.userDropdown = document.querySelector('.user-dropdown');
        this.elements.searchForm = document.querySelector('.search-form');
    },
    
    // Bind event listeners
    bindEvents: function() {
        // Mobile menu toggle
        if (this.elements.mobileMenuBtn) {
            this.elements.mobileMenuBtn.addEventListener('click', () => this.toggleMobileMenu());
        }
        
        // Close mobile menu on window resize
        window.addEventListener('resize', () => this.handleResize());
        
        // User dropdown toggle
        if (this.elements.userDropdown) {
            const userBtn = this.elements.userDropdown.querySelector('.user-btn');
            if (userBtn) {
                userBtn.addEventListener('click', () => this.toggleUserDropdown());
            }
        }
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => this.handleOutsideClick(e));
        
        // Search form submission
        if (this.elements.searchForm) {
            this.elements.searchForm.addEventListener('submit', (e) => this.handleSearch(e));
        }
    },
    
    // Toggle mobile menu
    toggleMobileMenu: function() {
        this.elements.navbarMenu.classList.toggle('active');
        document.body.classList.toggle('menu-open');
        
        // Toggle aria-expanded
        const expanded = this.elements.navbarMenu.classList.contains('active');
        this.elements.mobileMenuBtn.setAttribute('aria-expanded', expanded);
    },
    
    // Toggle user dropdown
    toggleUserDropdown: function() {
        const dropdownMenu = this.elements.userDropdown.querySelector('.dropdown-menu');
        dropdownMenu.classList.toggle('active');
    },
    
    // Handle outside click
    handleOutsideClick: function(e) {
        // Close user dropdown if clicking outside
        if (this.elements.userDropdown && !this.elements.userDropdown.contains(e.target)) {
            const dropdownMenu = this.elements.userDropdown.querySelector('.dropdown-menu');
            if (dropdownMenu) {
                dropdownMenu.classList.remove('active');
            }
        }
        
        // Close mobile menu if clicking outside and screen is mobile
        if (window.innerWidth <= 768 && this.elements.navbarMenu && 
            !this.elements.navbarMenu.contains(e.target) && 
            !this.elements.mobileMenuBtn.contains(e.target)) {
            this.elements.navbarMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    },
    
    // Handle window resize
    handleResize: function() {
        if (window.innerWidth > 768 && this.elements.navbarMenu) {
            this.elements.navbarMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    },
    
    // Setup sticky navbar
    setupStickyNavbar: function() {
        const navbar = this.elements.navbar;
        if (!navbar) return;
        
        const sticky = navbar.offsetTop;
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > sticky) {
                navbar.classList.add('sticky');
            } else {
                navbar.classList.remove('sticky');
            }
        });
    },
    
    // Setup active link highlighting
    setupActiveLink: function() {
        const currentPath = window.location.pathname;
        const links = document.querySelectorAll('.navbar-menu a');
        
        links.forEach(link => {
            const linkPath = link.getAttribute('href');
            if (currentPath.includes(linkPath) && linkPath !== '/') {
                link.classList.add('active');
            } else if (currentPath === '/' && linkPath === '/') {
                link.classList.add('active');
            }
        });
    },
    
    // Handle search
    handleSearch: function(e) {
        e.preventDefault();
        const searchInput = this.elements.searchForm.querySelector('input[name="search"]');
        const keyword = searchInput.value.trim();
        
        if (keyword) {
            window.location.href = `/sustainable-site/products.php?search=${encodeURIComponent(keyword)}`;
        }
    },
    
    // Update points display
    updatePoints: function(points) {
        const pointsElement = document.querySelector('.points-badge');
        if (pointsElement) {
            pointsElement.textContent = points;
            
            // Add animation
            pointsElement.classList.add('points-updated');
            setTimeout(() => {
                pointsElement.classList.remove('points-updated');
            }, 500);
        }
    }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => Navbar.init());