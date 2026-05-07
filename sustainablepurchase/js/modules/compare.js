/**
 * Compare Module
 * @description Handles product comparison functionality
 */

const Compare = {
    // State
    state: {
        products: [],
        maxProducts: 4,
        currentComparison: null
    },
    
    // DOM Elements
    elements: {
        container: null,
        compareTable: null,
        addProductBtn: null,
        clearBtn: null,
        shareBtn: null
    },
    
    // Initialize compare module
    init: function() {
        this.cacheElements();
        this.bindEvents();
        this.loadCompareList();
    },
    
    // Cache DOM elements
    cacheElements: function() {
        this.elements.container = document.querySelector('.compare-container');
        this.elements.compareTable = document.querySelector('.compare-table');
        this.elements.addProductBtn = document.querySelector('.add-product-btn');
        this.elements.clearBtn = document.querySelector('.clear-compare-btn');
        this.elements.shareBtn = document.querySelector('.share-compare-btn');
    },
    
    // Bind event listeners
    bindEvents: function() {
        if (this.elements.clearBtn) {
            this.elements.clearBtn.addEventListener('click', () => this.clearCompare());
        }
        
        if (this.elements.shareBtn) {
            this.elements.shareBtn.addEventListener('click', () => this.shareComparison());
        }
        
        if (this.elements.addProductBtn) {
            this.elements.addProductBtn.addEventListener('click', () => this.openProductSelector());
        }
    },
    
    // Load compare list from storage
    loadCompareList: function() {
        this.state.products = Storage.getCompareList();
        this.renderComparison();
        this.updateCompareCount();
    },
    
    // Render comparison table
    renderComparison: function() {
        if (!this.elements.compareTable) return;
        
        if (this.state.products.length === 0) {
            this.elements.compareTable.innerHTML = `
                <div class="empty-compare">
                    <p>No products selected for comparison.</p>
                    <p>Add up to ${this.state.maxProducts} products to compare their sustainability metrics.</p>
                    <button onclick="Compare.openProductSelector()" class="btn btn-primary">Browse Products</button>
                </div>
            `;
            return;
        }
        
        const tableHTML = `
            <table class="comparison-grid">
                <thead>
                    <tr>
                        <th>Features</th>
                        ${this.state.products.map(product => `
                            <th class="product-column">
                                <button class="remove-product" onclick="Compare.removeProduct(${product.id})">&times;</button>
                                <img src="${product.image_url || '/assets/images/placeholder.jpg'}" alt="${product.name}">
                                <h4>${product.name}</h4>
                            </th>
                        `).join('')}
                    </tr>
                </thead>
                <tbody>
                    ${this.renderComparisonRows()}
                    <tr class="comparison-actions">
                        <td>Actions</td>
                        ${this.state.products.map(product => `
                            <td>
                                <a href="/sustainable-site/product-detail.php?id=${product.id}" class="btn btn-sm">View Details</a>
                            </td>
                        `).join('')}
                    </tr>
                </tbody>
            </table>
            ${this.state.products.length < this.state.maxProducts ? 
                `<div class="add-more">
                    <button onclick="Compare.openProductSelector()" class="btn btn-secondary">Add Another Product (+)</button>
                </div>` : ''
            }
        `;
        
        this.elements.compareTable.innerHTML = tableHTML;
        this.highlightBestInCategory();
    },
    
    // Render comparison rows
    renderComparisonRows: function() {
        const metrics = [
            { key: 'category', label: 'Category', icon: '📁' },
            { key: 'price', label: 'Price', icon: '💰', formatter: (v) => Helpers.formatPrice(v) },
            { key: 'sustainability_score', label: 'Sustainability Score', icon: '🌿', formatter: (v) => `${v}/100` },
            { key: 'carbon_footprint', label: 'Carbon Footprint', icon: '🌍', formatter: (v) => `${v} kg CO₂` },
            { key: 'water_usage', label: 'Water Usage', icon: '💧', formatter: (v) => `${Helpers.formatNumber(v)} L` },
            { key: 'eco_certification', label: 'Certification', icon: '✅' },
            { key: 'description', label: 'Description', icon: '📝', formatter: (v) => Helpers.truncate(v, 100) }
        ];
        
        let rows = '';
        
        for (const metric of metrics) {
            rows += `
                <tr>
                    <td class="metric-label">
                        <span class="metric-icon">${metric.icon}</span>
                        ${metric.label}
                    </td>
                    ${this.state.products.map(product => {
                        let value = product[metric.key] || 'N/A';
                        if (metric.formatter) {
                            value = metric.formatter(value);
                        }
                        const isBest = this.isBestInMetric(product, metric.key);
                        return `
                            <td class="${isBest ? 'best-value' : ''}">
                                ${value}
                                ${isBest ? '<span class="best-badge">Best</span>' : ''}
                            </td>
                        `;
                    }).join('')}
                </tr>
            `;
        }
        
        return rows;
    },
    
    // Check if product is best in a metric
    isBestInMetric: function(product, metric) {
        if (this.state.products.length < 2) return false;
        
        const values = this.state.products.map(p => p[metric]);
        
        switch(metric) {
            case 'sustainability_score':
                return product[metric] === Math.max(...values);
            case 'price':
                return product[metric] === Math.min(...values);
            case 'carbon_footprint':
                return product[metric] === Math.min(...values);
            case 'water_usage':
                return product[metric] === Math.min(...values);
            default:
                return false;
        }
    },
    
    // Highlight best in category
    highlightBestInCategory: function() {
        const bestOverall = this.getBestOverall();
        if (bestOverall) {
            const bestRow = document.querySelector(`.product-column:has(img[alt="${bestOverall.name}"])`);
            if (bestRow) {
                bestRow.classList.add('best-overall');
            }
        }
    },
    
    // Get best overall product
    getBestOverall: function() {
        if (this.state.products.length === 0) return null;
        
        return this.state.products.reduce((best, current) => {
            return current.sustainability_score > best.sustainability_score ? current : best;
        }, this.state.products[0]);
    },
    
    // Add product to comparison
    addProduct: function(product) {
        if (this.state.products.length >= this.state.maxProducts) {
            Toast.warning(`You can only compare up to ${this.state.maxProducts} products`);
            return false;
        }
        
        if (this.state.products.some(p => p.id === product.id)) {
            Toast.warning('This product is already in comparison');
            return false;
        }
        
        this.state.products.push(product);
        Storage.saveCompareList(this.state.products);
        this.renderComparison();
        this.updateCompareCount();
        
        // Save to database if user is logged in
        if (AuthGuard.isAuthenticated()) {
            this.saveComparisonToDatabase();
        }
        
        Toast.success('Product added to comparison');
        return true;
    },
    
    // Remove product from comparison
    removeProduct: function(productId) {
        this.state.products = this.state.products.filter(p => p.id !== productId);
        Storage.saveCompareList(this.state.products);
        this.renderComparison();
        this.updateCompareCount();
        
        if (AuthGuard.isAuthenticated()) {
            this.saveComparisonToDatabase();
        }
        
        Toast.info('Product removed from comparison');
    },
    
    // Clear all products
    clearCompare: function() {
        if (this.state.products.length === 0) return;
        
        Modal.confirm('Clear Comparison', 'Are you sure you want to clear all products from comparison?', () => {
            this.state.products = [];
            Storage.saveCompareList(this.state.products);
            this.renderComparison();
            this.updateCompareCount();
            Toast.info('Comparison cleared');
        });
    },
    
    // Open product selector modal
    openProductSelector: async function() {
        const availableSlots = this.state.maxProducts - this.state.products.length;
        
        // Fetch available products
        try {
            const response = await API.products.getAll({ limit: 20 });
            if (response.success) {
                const availableProducts = response.data.products.filter(
                    p => !this.state.products.some(existing => existing.id === p.id)
                );
                
                const modalContent = `
                    <div class="product-selector">
                        <h3>Add Product to Compare (${availableSlots} slots available)</h3>
                        <div class="product-selector-grid">
                            ${availableProducts.map(product => `
                                <div class="product-selector-item" onclick="Compare.addProduct(${JSON.stringify(product).replace(/"/g, '&quot;')})">
                                    <img src="${product.image_url || '/assets/images/placeholder.jpg'}" alt="${product.name}">
                                    <h4>${product.name}</h4>
                                    <div class="sustainability-score">Score: ${product.sustainability_score}/100</div>
                                    <div class="price">${Helpers.formatPrice(product.price)}</div>
                                </div>
                            `).join('')}
                        </div>
                        ${availableProducts.length === 0 ? '<p class="no-products">No more products available to compare</p>' : ''}
                    </div>
                `;
                
                Modal.open({
                    title: 'Select Product',
                    content: modalContent,
                    size: 'large'
                });
            }
        } catch (error) {
            console.error('Error loading products:', error);
            Toast.error('Failed to load products');
        }
    },
    
    // Save comparison to database
    saveComparisonToDatabase: async function() {
        const productIds = this.state.products.map(p => p.id);
        
        try {
            await API.compare.save(productIds);
        } catch (error) {
            console.error('Failed to save comparison:', error);
        }
    },
    
    // Share comparison
    shareComparison: function() {
        if (this.state.products.length === 0) {
            Toast.warning('No products to share');
            return;
        }
        
        const productIds = this.state.products.map(p => p.id).join(',');
        const shareUrl = `${window.location.origin}/sustainable-site/compare.php?ids=${productIds}`;
        const shareText = `Check out my sustainable product comparison: ${this.state.products.map(p => p.name).join(' vs ')}`;
        
        // Open share modal with options
        Modal.open({
            title: 'Share Comparison',
            content: `
                <div class="share-options">
                    <p>Share this comparison with others:</p>
                    <div class="share-buttons">
                        <button onclick="window.open('https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}', '_blank')" class="share-btn facebook">Facebook</button>
                        <button onclick="window.open('https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}', '_blank')" class="share-btn twitter">Twitter</button>
                        <button onclick="window.open('https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}', '_blank')" class="share-btn whatsapp">WhatsApp</button>
                    </div>
                    <div class="share-link">
                        <input type="text" value="${shareUrl}" readonly id="shareLink">
                        <button onclick="Helpers.copyToClipboard(document.getElementById('shareLink').value)" class="btn btn-sm">Copy Link</button>
                    </div>
                </div>
            `
        });
        
        // Award points for sharing
        if (AuthGuard.isAuthenticated()) {
            this.awardSharePoints();
        }
    },
    
    // Award points for sharing
    awardSharePoints: async function() {
        try {
            await API.user.addPoints(Constants.POINTS_RULES.SHARE_PRODUCT, 'Product comparison shared');
            Toast.success(`You earned ${Constants.POINTS_RULES.SHARE_PRODUCT} points for sharing!`);
        } catch (error) {
            console.error('Failed to award points:', error);
        }
    },
    
    // Update compare count in UI
    updateCompareCount: function() {
        const countElement = document.querySelector('.compare-count');
        if (countElement) {
            countElement.textContent = this.state.products.length;
            countElement.style.display = this.state.products.length > 0 ? 'inline-block' : 'none';
        }
    },
    
    // Get comparison statistics
    getComparisonStats: function() {
        if (this.state.products.length === 0) return null;
        
        const stats = {
            bestScore: Math.max(...this.state.products.map(p => p.sustainability_score)),
            averageScore: this.state.products.reduce((sum, p) => sum + p.sustainability_score, 0) / this.state.products.length,
            totalCarbon: this.state.products.reduce((sum, p) => sum + (p.carbon_footprint || 0), 0),
            mostExpensive: Math.max(...this.state.products.map(p => p.price)),
            leastExpensive: Math.min(...this.state.products.map(p => p.price))
        };
        
        return stats;
    },
    
    // Export comparison as PDF (would require server-side)
    exportAsPDF: function() {
        Toast.info('PDF export feature coming soon');
    }
};

// Initialize on page load if on compare page
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('compare.php')) {
        Compare.init();
    }
});