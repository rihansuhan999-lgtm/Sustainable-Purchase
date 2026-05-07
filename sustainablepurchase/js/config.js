/**
 * Application Configuration
 * @description Global configuration settings for the application
 */

const Config = {
    // API Configuration
    api: {
        baseUrl: '/sustainable-site/api',
        timeout: 30000,
        retryAttempts: 3,
        endpoints: {
            auth: {
                login: '/auth/login.php',
                register: '/auth/register.php',
                logout: '/auth/logout.php'
            },
            products: {
                list: '/products/get-products.php',
                detail: '/products/get-product.php',
                compare: '/products/compare.php'
            },
            rewards: {
                list: '/rewards/get-rewards.php',
                redeem: '/rewards/redeem.php'
            },
            user: {
                profile: '/user/profile.php',
                dashboard: '/user/dashboard.php'
            }
        }
    },
    
    // Feature flags
    features: {
        enableAnalytics: true,
        enablePushNotifications: false,
        enableSocialLogin: true,
        enableProductComparison: true,
        enableRewardsSystem: true
    },
    
    // Pagination settings
    pagination: {
        defaultItemsPerPage: 12,
        maxItemsPerPage: 50,
        options: [12, 24, 36, 48]
    },
    
    // File upload settings
    upload: {
        maxSize: 5242880, // 5MB in bytes
        allowedTypes: ['image/jpeg', 'image/png', 'image/gif'],
        maxFiles: 5
    },
    
    // Cache settings
    cache: {
        enabled: true,
        duration: 3600000, // 1 hour in milliseconds
        prefix: 'sustainable_'
    },
    
    // UI Configuration
    ui: {
        theme: 'light',
        animationsEnabled: true,
        toastDuration: 3000,
        debounceDelay: 300
    },
    
    // Sustainability scoring thresholds
    sustainability: {
        excellent: 80,
        good: 60,
        average: 40,
        poor: 20
    },
    
    // Points system
    points: {
        compareProducts: 10,
        dailyLogin: 5,
        shareProduct: 15,
        writeReview: 20,
        referFriend: 50
    },
    
    // Get full API URL
    getApiUrl: function(endpoint) {
        return this.api.baseUrl + endpoint;
    },
    
    // Get sustainability level
    getSustainabilityLevel: function(score) {
        if (score >= this.sustainability.excellent) return 'Excellent';
        if (score >= this.sustainability.good) return 'Good';
        if (score >= this.sustainability.average) return 'Average';
        if (score >= this.sustainability.poor) return 'Poor';
        return 'Needs Improvement';
    },
    
    // Get sustainability color
    getSustainabilityColor: function(score) {
        if (score >= this.sustainability.excellent) return '#28a745';
        if (score >= this.sustainability.good) return '#20c997';
        if (score >= this.sustainability.average) return '#ffc107';
        if (score >= this.sustainability.poor) return '#fd7e14';
        return '#dc3545';
    }
};

// Freeze configuration to prevent modifications
Object.freeze(Config);