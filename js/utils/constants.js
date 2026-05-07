// App constants
const APP_NAME = 'SustainableSite';
const APP_VERSION = '1.0.0';

// API endpoints (for future use)
const API_BASE_URL = 'https://api.sustainablesite.com/v1';

// Storage keys
const STORAGE_KEYS = {
    USER: 'currentUser',
    SESSION: 'userSession',
    USERS: 'sustainable_users',
    COMPARE_LIST: 'compareList',
    SETTINGS: 'userSettings'
};

// Product categories
const PRODUCT_CATEGORIES = {
    ELECTRONICS: 'electronics',
    CLOTHING: 'clothing',
    HOME: 'home',
    BEAUTY: 'beauty',
    FOOD: 'food'
};

// Reward tiers
const REWARD_TIERS = {
    BRONZE: { points: 0, name: 'Bronze' },
    SILVER: { points: 500, name: 'Silver' },
    GOLD: { points: 1000, name: 'Gold' },
    PLATINUM: { points: 2000, name: 'Platinum' }
};

// Eco score thresholds
const ECO_SCORES = {
    EXCELLENT: { min: 80, label: 'Excellent' },
    GOOD: { min: 60, label: 'Good' },
    FAIR: { min: 40, label: 'Fair' },
    POOR: { min: 0, label: 'Poor' }
};