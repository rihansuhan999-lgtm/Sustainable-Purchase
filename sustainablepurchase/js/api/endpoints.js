/**
 * API Endpoints Module
 * @description Centralized API endpoint definitions
 */

const API = {
    // Authentication endpoints
    auth: {
        login: () => apiClient.post('/auth/login.php'),
        register: (data) => apiClient.post('/auth/register.php', data),
        logout: () => apiClient.post('/auth/logout.php'),
        refreshToken: () => apiClient.post('/auth/refresh-token.php'),
        forgotPassword: (email) => apiClient.post('/auth/forgot-password.php', { email }),
        resetPassword: (token, password) => apiClient.post('/auth/reset-password.php', { token, password })
    },
    
    // Product endpoints
    products: {
        getAll: (params = {}) => apiClient.get('/products/get-products.php', params),
        getById: (id) => apiClient.get(`/products/get-product.php?id=${id}`),
        getByCategory: (category) => apiClient.get('/products/get-products.php', { category }),
        search: (keyword) => apiClient.get('/products/get-products.php', { search: keyword }),
        getTopSustainable: (limit = 4) => apiClient.get('/products/get-products.php', { top: true, limit }),
        compare: (productIds) => apiClient.get('/products/compare.php', { ids: productIds.join(',') })
    },
    
    // Rewards endpoints
    rewards: {
        getAll: () => apiClient.get('/rewards/get-rewards.php'),
        getById: (id) => apiClient.get(`/rewards/get-reward.php?id=${id}`),
        redeem: (rewardId) => apiClient.post('/rewards/redeem.php', { reward_id: rewardId }),
        getHistory: () => apiClient.get('/rewards/history.php')
    },
    
    // User endpoints
    user: {
        getProfile: () => apiClient.get('/user/profile.php'),
        updateProfile: (data) => apiClient.put('/user/profile.php', data),
        changePassword: (data) => apiClient.post('/user/change-password.php', data),
        getDashboard: () => apiClient.get('/user/dashboard.php'),
        getPoints: () => apiClient.get('/user/points.php'),
        uploadAvatar: (file) => apiClient.upload('/user/avatar.php', file)
    },
    
    // Compare endpoints
    compare: {
        save: (productIds) => apiClient.post('/compare/save.php', { product_ids: productIds }),
        getHistory: () => apiClient.get('/compare/history.php'),
        clearHistory: () => apiClient.delete('/compare/clear-history.php')
    }
};

// Export API endpoints
if (typeof module !== 'undefined' && module.exports) {
    module.exports = API;
}