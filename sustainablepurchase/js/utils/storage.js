/**
 * Storage Module
 * @description Handles browser storage operations (localStorage, sessionStorage)
 */

const Storage = {
    // Storage type
    types: {
        LOCAL: 'localStorage',
        SESSION: 'sessionStorage'
    },
    
    // Default storage
    defaultType: 'localStorage',
    
    // Set item
    set: function(key, value, type = this.defaultType) {
        const storage = window[type];
        if (!storage) return false;
        
        try {
            const data = {
                value: value,
                timestamp: Date.now(),
                type: typeof value
            };
            storage.setItem(key, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('Storage set error:', e);
            return false;
        }
    },
    
    // Get item
    get: function(key, type = this.defaultType) {
        const storage = window[type];
        if (!storage) return null;
        
        try {
            const item = storage.getItem(key);
            if (!item) return null;
            
            const data = JSON.parse(item);
            return data.value;
        } catch (e) {
            console.error('Storage get error:', e);
            return null;
        }
    },
    
    // Remove item
    remove: function(key, type = this.defaultType) {
        const storage = window[type];
        if (!storage) return false;
        
        storage.removeItem(key);
        return true;
    },
    
    // Clear all items
    clear: function(type = this.defaultType) {
        const storage = window[type];
        if (!storage) return false;
        
        storage.clear();
        return true;
    },
    
    // Check if key exists
    has: function(key, type = this.defaultType) {
        const storage = window[type];
        if (!storage) return false;
        
        return storage.getItem(key) !== null;
    },
    
    // Get all keys
    keys: function(type = this.defaultType) {
        const storage = window[type];
        if (!storage) return [];
        
        return Object.keys(storage);
    },
    
    // Get item with metadata
    getWithMeta: function(key, type = this.defaultType) {
        const storage = window[type];
        if (!storage) return null;
        
        try {
            const item = storage.getItem(key);
            if (!item) return null;
            
            return JSON.parse(item);
        } catch (e) {
            console.error('Storage get meta error:', e);
            return null;
        }
    },
    
    // Set item with expiry
    setWithExpiry: function(key, value, expiryMs, type = this.defaultType) {
        const storage = window[type];
        if (!storage) return false;
        
        try {
            const data = {
                value: value,
                expiry: Date.now() + expiryMs,
                timestamp: Date.now()
            };
            storage.setItem(key, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('Storage set expiry error:', e);
            return false;
        }
    },
    
    // Get item with expiry check
    getWithExpiry: function(key, type = this.defaultType) {
        const storage = window[type];
        if (!storage) return null;
        
        try {
            const item = storage.getItem(key);
            if (!item) return null;
            
            const data = JSON.parse(item);
            
            // Check if expired
            if (data.expiry && Date.now() > data.expiry) {
                storage.removeItem(key);
                return null;
            }
            
            return data.value;
        } catch (e) {
            console.error('Storage get expiry error:', e);
            return null;
        }
    },
    
    // Get storage size
    getSize: function(type = this.defaultType) {
        const storage = window[type];
        if (!storage) return 0;
        
        let size = 0;
        for (const key in storage) {
            if (storage.hasOwnProperty(key)) {
                size += storage.getItem(key).length;
            }
        }
        return size;
    },
    
    // Get remaining storage space (approximate)
    getRemainingSpace: function(type = this.defaultType) {
        const maxSize = 5 * 1024 * 1024; // 5MB typical limit
        const currentSize = this.getSize(type);
        return maxSize - currentSize;
    },
    
    // Is storage available
    isAvailable: function(type = this.defaultType) {
        try {
            const storage = window[type];
            const testKey = '__storage_test__';
            storage.setItem(testKey, 'test');
            storage.removeItem(testKey);
            return true;
        } catch (e) {
            return false;
        }
    },
    
    // Clear expired items
    clearExpired: function(type = this.defaultType) {
        const storage = window[type];
        if (!storage) return 0;
        
        let cleared = 0;
        for (let i = 0; i < storage.length; i++) {
            const key = storage.key(i);
            const item = storage.getItem(key);
            
            try {
                const data = JSON.parse(item);
                if (data.expiry && Date.now() > data.expiry) {
                    storage.removeItem(key);
                    cleared++;
                }
            } catch (e) {
                // Not a JSON item or no expiry, skip
            }
        }
        
        return cleared;
    },
    
    // Save user session
    saveUserSession: function(user, remember = false) {
        const type = remember ? this.types.LOCAL : this.types.SESSION;
        this.set('user', user, type);
        if (user.token) {
            this.set('token', user.token, type);
        }
    },
    
    // Get user session
    getUserSession: function() {
        let user = this.get('user', this.types.LOCAL);
        if (!user) {
            user = this.get('user', this.types.SESSION);
        }
        return user;
    },
    
    // Clear user session
    clearUserSession: function() {
        this.remove('user', this.types.LOCAL);
        this.remove('token', this.types.LOCAL);
        this.remove('user', this.types.SESSION);
        this.remove('token', this.types.SESSION);
    },
    
    // Save compare list
    saveCompareList: function(products) {
        this.set('compare_list', products, this.types.LOCAL);
    },
    
    // Get compare list
    getCompareList: function() {
        return this.get('compare_list', this.types.LOCAL) || [];
    },
    
    // Add to compare list
    addToCompare: function(product) {
        const list = this.getCompareList();
        if (!list.find(p => p.id === product.id) && list.length < 4) {
            list.push(product);
            this.saveCompareList(list);
            return true;
        }
        return false;
    },
    
    // Remove from compare list
    removeFromCompare: function(productId) {
        let list = this.getCompareList();
        list = list.filter(p => p.id !== productId);
        this.saveCompareList(list);
        return list;
    },
    
    // Clear compare list
    clearCompareList: function() {
        this.remove('compare_list', this.types.LOCAL);
    },
    
    // Save favorites
    saveFavorites: function(favorites) {
        this.set('favorites', favorites, this.types.LOCAL);
    },
    
    // Get favorites
    getFavorites: function() {
        return this.get('favorites', this.types.LOCAL) || [];
    },
    
    // Toggle favorite
    toggleFavorite: function(product) {
        let favorites = this.getFavorites();
        const index = favorites.findIndex(f => f.id === product.id);
        
        if (index === -1) {
            favorites.push(product);
        } else {
            favorites.splice(index, 1);
        }
        
        this.saveFavorites(favorites);
        return favorites;
    },
    
    // Is favorite
    isFavorite: function(productId) {
        const favorites = this.getFavorites();
        return favorites.some(f => f.id === productId);
    },
    
    // Save recent products
    saveRecentProduct: function(product, maxItems = 10) {
        let recent = this.get('recent_products', this.types.LOCAL) || [];
        
        // Remove if already exists
        recent = recent.filter(p => p.id !== product.id);
        
        // Add to beginning
        recent.unshift(product);
        
        // Limit size
        if (recent.length > maxItems) {
            recent = recent.slice(0, maxItems);
        }
        
        this.set('recent_products', recent, this.types.LOCAL);
    },
    
    // Get recent products
    getRecentProducts: function() {
        return this.get('recent_products', this.types.LOCAL) || [];
    },
    
    // Clear all app data
    clearAllAppData: function() {
        const keys = ['user', 'token', 'compare_list', 'favorites', 'recent_products', 'theme'];
        keys.forEach(key => {
            this.remove(key, this.types.LOCAL);
            this.remove(key, this.types.SESSION);
        });
    }
};