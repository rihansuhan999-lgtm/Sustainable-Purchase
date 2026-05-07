/**
 * Loader Module
 * @description Manages loading indicators throughout the application
 */

const Loader = {
    // Loader instances
    instances: new Map(),
    
    // Show loader
    show: function(element = null, options = {}) {
        const target = element || document.body;
        const loaderId = this.getLoaderId(target);
        
        // Check if loader already exists
        if (this.instances.has(loaderId)) {
            return;
        }
        
        // Create loader
        const loader = this.createLoader(options);
        target.style.position = 'relative';
        target.appendChild(loader);
        
        // Store instance
        this.instances.set(loaderId, loader);
        
        return loader;
    },
    
    // Hide loader
    hide: function(element = null) {
        const target = element || document.body;
        const loaderId = this.getLoaderId(target);
        
        const loader = this.instances.get(loaderId);
        if (loader) {
            loader.remove();
            target.style.position = '';
            this.instances.delete(loaderId);
        }
    },
    
    // Create loader element
    createLoader: function(options = {}) {
        const loader = document.createElement('div');
        loader.className = 'loader-overlay';
        
        const size = options.size || 40;
        const color = options.color || '#2ecc71';
        
        loader.innerHTML = `
            <div class="loader-spinner" style="
                width: ${size}px;
                height: ${size}px;
                border: 3px solid #f3f3f3;
                border-top: 3px solid ${color};
                border-radius: 50%;
                animation: spin 1s linear infinite;
            "></div>
            ${options.text ? `<div class="loader-text">${options.text}</div>` : ''}
        `;
        
        // Add styles if not exists
        if (!document.querySelector('#loader-styles')) {
            const styles = document.createElement('style');
            styles.id = 'loader-styles';
            styles.textContent = `
                .loader-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(255,255,255,0.8);
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    z-index: 1000;
                }
                
                .loader-text {
                    margin-top: 10px;
                    color: #333;
                    font-size: 14px;
                }
                
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `;
            document.head.appendChild(styles);
        }
        
        return loader;
    },
    
    // Get loader ID for element
    getLoaderId: function(element) {
        if (element === document.body) return 'body-loader';
        return element.id || `loader-${Date.now()}`;
    },
    
    // Show button loader
    showButtonLoader: function(button, text = 'Loading...') {
        if (!button) return;
        
        const originalText = button.textContent;
        button.dataset.originalText = originalText;
        button.disabled = true;
        button.classList.add('btn-loading');
        button.innerHTML = `
            <span class="spinner"></span>
            ${text}
        `;
        
        // Store original state
        button.dataset.loaderState = 'active';
    },
    
    // Hide button loader
    hideButtonLoader: function(button) {
        if (!button) return;
        
        if (button.dataset.originalText) {
            button.textContent = button.dataset.originalText;
            delete button.dataset.originalText;
        }
        button.disabled = false;
        button.classList.remove('btn-loading');
        delete button.dataset.loaderState;
    },
    
    // Show page loader
    showPageLoader: function() {
        const loader = this.createLoader({ size: 60, text: 'Loading...' });
        loader.style.position = 'fixed';
        loader.style.backgroundColor = 'rgba(255,255,255,0.9)';
        document.body.appendChild(loader);
        this.pageLoader = loader;
    },
    
    // Hide page loader
    hidePageLoader: function() {
        if (this.pageLoader) {
            this.pageLoader.remove();
            this.pageLoader = null;
        }
    },
    
    // Create skeleton loader
    createSkeleton: function(type = 'card', count = 3) {
        let skeletonHTML = '';
        
        switch(type) {
            case 'card':
                skeletonHTML = `
                    <div class="skeleton-card">
                        <div class="skeleton-image"></div>
                        <div class="skeleton-title"></div>
                        <div class="skeleton-text"></div>
                        <div class="skeleton-text short"></div>
                    </div>
                `;
                break;
            case 'product':
                skeletonHTML = `
                    <div class="skeleton-product">
                        <div class="skeleton-image"></div>
                        <div class="skeleton-title"></div>
                        <div class="skeleton-price"></div>
                        <div class="skeleton-rating"></div>
                    </div>
                `;
                break;
            default:
                skeletonHTML = `
                    <div class="skeleton-item">
                        <div class="skeleton-line"></div>
                        <div class="skeleton-line"></div>
                    </div>
                `;
        }
        
        const container = document.createElement('div');
        container.className = 'skeleton-container';
        
        for (let i = 0; i < count; i++) {
            container.insertAdjacentHTML('beforeend', skeletonHTML);
        }
        
        // Add skeleton styles
        this.addSkeletonStyles();
        
        return container;
    },
    
    // Add skeleton styles
    addSkeletonStyles: function() {
        if (document.querySelector('#skeleton-styles')) return;
        
        const styles = document.createElement('style');
        styles.id = 'skeleton-styles';
        styles.textContent = `
            .skeleton-container {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
                gap: 20px;
            }
            
            .skeleton-card,
            .skeleton-product {
                background: white;
                border-radius: 8px;
                overflow: hidden;
                box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            }
            
            .skeleton-image {
                width: 100%;
                height: 200px;
                background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
                background-size: 200% 100%;
                animation: shimmer 1.5s infinite;
            }
            
            .skeleton-title {
                height: 20px;
                margin: 15px;
                background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
                background-size: 200% 100%;
                animation: shimmer 1.5s infinite;
                border-radius: 4px;
            }
            
            .skeleton-text {
                height: 14px;
                margin: 10px 15px;
                background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
                background-size: 200% 100%;
                animation: shimmer 1.5s infinite;
                border-radius: 4px;
            }
            
            .skeleton-text.short {
                width: 60%;
            }
            
            .skeleton-price {
                height: 24px;
                width: 80px;
                margin: 15px;
                background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
                background-size: 200% 100%;
                animation: shimmer 1.5s infinite;
                border-radius: 4px;
            }
            
            @keyframes shimmer {
                0% { background-position: 200% 0; }
                100% { background-position: -200% 0; }
            }
        `;
        document.head.appendChild(styles);
    }
};