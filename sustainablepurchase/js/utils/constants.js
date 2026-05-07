/**
 * Constants Module
 * @description Application-wide constants
 */

const Constants = {
    // Sustainability levels
    SUSTAINABILITY_LEVELS: {
        EXCELLENT: { min: 80, label: 'Excellent', color: '#28a745' },
        GOOD: { min: 60, label: 'Good', color: '#20c997' },
        AVERAGE: { min: 40, label: 'Average', color: '#ffc107' },
        POOR: { min: 20, label: 'Poor', color: '#fd7e14' },
        NEEDS_IMPROVEMENT: { min: 0, label: 'Needs Improvement', color: '#dc3545' }
    },
    
    // Points earning rules
    POINTS_RULES: {
        COMPARE_PRODUCTS: 10,
        DAILY_LOGIN: 5,
        WRITE_REVIEW: 20,
        SHARE_PRODUCT: 15,
        REFER_FRIEND: 50,
        COMPLETE_PROFILE: 25,
        FIRST_PURCHASE: 100
    },
    
    // Product categories
    PRODUCT_CATEGORIES: {
        CLOTHING: 'Clothing',
        ELECTRONICS: 'Electronics',
        HOME: 'Home',
        PERSONAL_CARE: 'Personal Care',
        FOOD: 'Food',
        TRANSPORT: 'Transport',
        LIFESTYLE: 'Lifestyle'
    },
    
    // Eco certifications
    ECO_CERTIFICATIONS: {
        FSC: 'Forest Stewardship Council',
        GOTS: 'Global Organic Textile Standard',
        ENERGY_STAR: 'Energy Star',
        BPI: 'BPI Compostable',
        LEED: 'LEED Certified',
        FAIR_TRADE: 'Fair Trade Certified',
        USDA_ORGANIC: 'USDA Organic'
    },
    
    // Error messages
    ERROR_MESSAGES: {
        NETWORK_ERROR: 'Network error. Please check your internet connection.',
        SERVER_ERROR: 'Server error. Please try again later.',
        UNAUTHORIZED: 'You are not authorized to perform this action.',
        NOT_FOUND: 'The requested resource was not found.',
        VALIDATION_ERROR: 'Please check your input and try again.',
        SESSION_EXPIRED: 'Your session has expired. Please login again.'
    },
    
    // Success messages
    SUCCESS_MESSAGES: {
        LOGIN_SUCCESS: 'Login successful! Redirecting...',
        REGISTER_SUCCESS: 'Registration successful! Please login.',
        PROFILE_UPDATED: 'Profile updated successfully!',
        PASSWORD_CHANGED: 'Password changed successfully!',
        REWARD_REDEEMED: 'Reward redeemed successfully!',
        COMPARE_SAVED: 'Comparison saved successfully!'
    },
    
    // Storage keys
    STORAGE_KEYS: {
        USER: 'user',
        TOKEN: 'token',
        THEME: 'theme',
        COMPARE_LIST: 'compare_list',
        RECENT_PRODUCTS: 'recent_products',
        FAVORITES: 'favorites'
    },
    
    // API endpoints
    API_ENDPOINTS: {
        AUTH: {
            LOGIN: '/auth/login.php',
            REGISTER: '/auth/register.php',
            LOGOUT: '/auth/logout.php'
        },
        PRODUCTS: {
            LIST: '/products/get-products.php',
            DETAIL: '/products/get-product.php',
            COMPARE: '/products/compare.php'
        },
        REWARDS: {
            LIST: '/rewards/get-rewards.php',
            REDEEM: '/rewards/redeem.php'
        },
        USER: {
            PROFILE: '/user/profile.php',
            DASHBOARD: '/user/dashboard.php'
        }
    },
    
    // Local storage prefix
    STORAGE_PREFIX: 'sustainable_',
    
    // Cache duration (in milliseconds)
    CACHE_DURATION: {
        SHORT: 5 * 60 * 1000,    // 5 minutes
        MEDIUM: 30 * 60 * 1000,  // 30 minutes
        LONG: 24 * 60 * 60 * 1000 // 24 hours
    },
    
    // Pagination defaults
    PAGINATION: {
        DEFAULT_ITEMS_PER_PAGE: 12,
        MAX_ITEMS_PER_PAGE: 50,
        PAGE_SIZES: [12, 24, 36, 48]
    },
    
    // File upload limits
    UPLOAD: {
        MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
        ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
        MAX_FILES: 5
    },
    
    // Date formats
    DATE_FORMATS: {
        DISPLAY: 'MMM DD, YYYY',
        DISPLAY_TIME: 'MMM DD, YYYY HH:mm',
        API: 'YYYY-MM-DD',
        API_TIME: 'YYYY-MM-DD HH:mm:ss'
    },
    
    // Currency settings
    CURRENCY: {
        SYMBOL: '$',
        CODE: 'USD',
        POSITION: 'before' // 'before' or 'after'
    },
    
    // Theme settings
    THEMES: {
        LIGHT: 'light',
        DARK: 'dark',
        SYSTEM: 'system'
    },
    
    // Animation durations
    ANIMATION: {
        FAST: 150,
        NORMAL: 300,
        SLOW: 500
    },
    
    // Breakpoints
    BREAKPOINTS: {
        MOBILE: 768,
        TABLET: 1024,
        DESKTOP: 1280,
        WIDE: 1536
    },
    
    // Social media platforms
    SOCIAL_PLATFORMS: {
        FACEBOOK: 'facebook',
        TWITTER: 'twitter',
        INSTAGRAM: 'instagram',
        LINKEDIN: 'linkedin',
        WHATSAPP: 'whatsapp'
    },
    
    // Get sustainability level by score
    getSustainabilityLevel: function(score) {
        for (const [key, level] of Object.entries(this.SUSTAINABILITY_LEVELS)) {
            if (score >= level.min) return level;
        }
        return this.SUSTAINABILITY_LEVELS.NEEDS_IMPROVEMENT;
    },
    
    // Get storage key with prefix
    getStorageKey: function(key) {
        return this.STORAGE_PREFIX + key;
    }
};

// Freeze constants to prevent modification
Object.freeze(Constants);