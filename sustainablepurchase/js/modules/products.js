/**
 * Products Module
 * @description Handles product listing, filtering, and searching functionality
 */

const Products = {
    // State
    state: {
        products: [],
        currentCategory: null,
        currentPage: 1,
        itemsPerPage: 12,
        totalProducts: 0,
        isLoading: false,
        sortBy: 'default'
    },
    
    // DOM Elements
    elements: {
        container: null,
        filterForm: null,
        sortSelect: null,
        pagination: null,
        loadingSpinner: null
    },
    
    // Initialize products module
    init: function() {
        this.cacheElements();
        this.bindEvents();
        this.loadProducts();
    },
    
    // Cache DOM elements
    cacheElements: function() {
        this.elements.container = document.querySelector('.products-grid');
        this.elements.filterForm = document.querySelector('.filter-form');
        this.elements.sortSelect = document.querySelector('.sort-by');
        this.elements.pagination = document.querySelector('.pagination');
        this.elements.categoryFilter = document.querySelectorAll('.category-filter');
    },
    
    // Bind event listeners
    bindEvents: function() {
        if (this.elements.sortSelect) {
            this.elements.sortSelect.addEventListener('change', () => this.handleSort());
        }
        
        if (this.elements.categoryFilter) {
            this.elements.categoryFilter.forEach(filter => {
                filter.addEventListener('click', (e) => this.handleCategoryFilter(e));
            });
        }
        
        // Price range filter
        const priceRange = document.querySelector('.price-range');
        if (priceRange) {
            priceRange.addEventListener('input', Helpers.debounce(() => this.handlePriceFilter(), 300));
        }
    },
    
    // Load products from API
    loadProducts: async function() {
        if (this.state.isLoading) return;
        
        this.showLoading();
        this.state.isLoading = true;
        
        const params = {
            page: this.state.currentPage,
            limit: this.state.itemsPerPage,
            category: this.state.currentCategory,
            sort: this.state.sortBy
        };
        
        try {
            const response = await API.products.getAll(params);
            if (response.success) {
                this.state.products = response.data.products;
                this.state.totalProducts = response.data.total;
                this.renderProducts();
                this.renderPagination();
            } else {
                this.showError('Failed to load products');
            }
        } catch (error) {
            console.error('Load products error:', error);
            this.showError('Network error. Please try again.');
        } finally {
            this.hideLoading();
            this.state.isLoading = false;
        }
    },
    
    // Render products
    renderProducts: function() {
        if (!this.elements.container) return;
        
        if (this.state.products.length === 0) {
            this.elements.container.innerHTML = `
                <div class="no-products">
                    <p>No products found.</p>
                    <button onclick="Products.resetFilters()" class="btn btn-primary">Reset Filters</button>
                </div>
            `;
            return;
        }
        
        const productsHTML = this.state.products.map(product => this.createProductCard(product)).join('');
        this.elements.container.innerHTML = productsHTML;
    },
    
    // Create product card HTML
    createProductCard: function(product) {
        const sustainabilityLevel = Constants.getSustainabilityLevel(product.sustainability_score);
        const scoreColor = Helpers.getSustainabilityColor(product.sustainability_score);
        
        return `
            <div class="product-card" data-product-id="${product.id}">
                <div class="product-image">
                    <img src="${product.image_url || '/assets/images/placeholder.jpg'}" alt="${product.name}">
                    <button class="favorite-btn ${Storage.isFavorite(product.id) ? 'active' : ''}" 
                            onclick="Products.toggleFavorite(${product.id})">
                        ♥
                    </button>
                </div>
                <div class="product-info">
                    <h3 class="product-title">${Helpers.truncate(product.name, 40)}</h3>
                    <div class="product-category">${product.category}</div>
                    <div class="sustainability-score" style="background: ${scoreColor}">
                        Score: ${product.sustainability_score}/100
                    </div>
                    <div class="product-price">${Helpers.formatPrice(product.price)}</div>
                    <div class="product-actions">
                        <a href="/sustainable-site/product-detail.php?id=${product.id}" class="btn btn-sm">View</a>
                        <button onclick="Products.addToCompare(${product.id})" class="btn btn-sm btn-secondary">Compare</button>
                    </div>
                </div>
            </div>
        `;
    },
    
    // Handle sort change
    handleSort: function() {
        this.state.sortBy = this.elements.sortSelect.value;
        this.state.currentPage = 1;
        this.loadProducts();
    },
    
    // Handle category filter
    handleCategoryFilter: function(e) {
        const category = e.target.dataset.category;
        this.state.currentCategory = category === 'all' ? null : category;
        this.state.currentPage = 1;
        
        // Update active class
        this.elements.categoryFilter.forEach(filter => {
            filter.classList.remove('active');
        });
        e.target.classList.add('active');
        
        this.loadProducts();
    },
    
    // Handle price filter
    handlePriceFilter: function() {
        const minPrice = document.querySelector('.price-min').value;
        const maxPrice = document.querySelector('.price-max').value;
        
        this.state.priceRange = { min: minPrice, max: maxPrice };
        this.state.currentPage = 1;
        this.loadProducts();
    },
    
    // Handle search
    handleSearch: function(keyword) {
        this.state.searchKeyword = keyword;
        this.state.currentPage = 1;
        this.loadProducts();
    },
    
    // Add to compare
    addToCompare: function(productId) {
        const product = this.state.products.find(p => p.id === productId);
        if (product) {
            const added = Storage.addToCompare(product);
            if (added) {
                Toast.success('Product added to comparison');
            } else {
                Toast.warning('Comparison list is full (max 4 products)');
            }
        }
    },
    
    // Toggle favorite
    toggleFavorite: function(productId) {
        const product = this.state.products.find(p => p.id === productId);
        if (product) {
            const favorites = Storage.toggleFavorite(product);
            const isFavorite = favorites.some(f => f.id === productId);
            
            // Update button UI
            const favoriteBtn = document.querySelector(`.product-card[data-product-id="${productId}"] .favorite-btn`);
            if (favoriteBtn) {
                favoriteBtn.classList.toggle('active', isFavorite);
            }
            
            Toast.success(isFavorite ? 'Added to favorites' : 'Removed from favorites');
        }
    },
    
    // Render pagination
    renderPagination: function() {
        if (!this.elements.pagination) return;
        
        const totalPages = Math.ceil(this.state.totalProducts / this.state.itemsPerPage);
        if (totalPages <= 1) {
            this.elements.pagination.innerHTML = '';
            return;
        }
        
        let paginationHTML = '';
        
        // Previous button
        if (this.state.currentPage > 1) {
            paginationHTML += `<button onclick="Products.goToPage(${this.state.currentPage - 1})">«</button>`;
        }
        
        // Page numbers
        const startPage = Math.max(1, this.state.currentPage - 2);
        const endPage = Math.min(totalPages, startPage + 4);
        
        for (let i = startPage; i <= endPage; i++) {
            paginationHTML += `<button onclick="Products.goToPage(${i})" ${i === this.state.currentPage ? 'class="active"' : ''}>${i}</button>`;
        }
        
        // Next button
        if (this.state.currentPage < totalPages) {
            paginationHTML += `<button onclick="Products.goToPage(${this.state.currentPage + 1})">»</button>`;
        }
        
        this.elements.pagination.innerHTML = paginationHTML;
    },
    
    // Go to page
    goToPage: function(page) {
        this.state.currentPage = page;
        this.loadProducts();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    
    // Reset filters
    resetFilters: function() {
        this.state.currentCategory = null;
        this.state.sortBy = 'default';
        this.state.currentPage = 1;
        this.state.priceRange = null;
        this.state.searchKeyword = null;
        
        if (this.elements.sortSelect) {
            this.elements.sortSelect.value = 'default';
        }
        
        if (this.elements.categoryFilter) {
            this.elements.categoryFilter.forEach(filter => {
                filter.classList.remove('active');
                if (filter.dataset.category === 'all') {
                    filter.classList.add('active');
                }
            });
        }
        
        this.loadProducts();
    },
    
    // Show loading state
    showLoading: function() {
        if (this.elements.container) {
            this.elements.container.innerHTML = '<div class="spinner"></div>';
        }
    },
    
    // Hide loading state
    hideLoading: function() {
        // Loading removed when rendering
    },
    
    // Show error message
    showError: function(message) {
        if (this.elements.container) {
            this.elements.container.innerHTML = `
                <div class="error-message">
                    <p>${message}</p>
                    <button onclick="Products.loadProducts()" class="btn btn-primary">Try Again</button>
                </div>
            `;
        }
    }
};

// Initialize on page load if on products page
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('products.php')) {
        Products.init();
    }
});