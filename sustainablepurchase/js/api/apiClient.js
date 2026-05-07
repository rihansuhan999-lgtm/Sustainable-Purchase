/**
 * API Client Module
 * @description Handles all API requests to the backend
 */

class ApiClient {
    constructor() {
        this.baseUrl = Config.api.baseUrl;
        this.timeout = Config.api.timeout;
        this.retryAttempts = Config.api.retryAttempts;
        this.setupInterceptors();
    }
    
    // Setup request/response interceptors
    setupInterceptors() {
        this.requestInterceptors = [];
        this.responseInterceptors = [];
    }
    
    // Add request interceptor
    addRequestInterceptor(interceptor) {
        this.requestInterceptors.push(interceptor);
    }
    
    // Add response interceptor
    addResponseInterceptor(interceptor) {
        this.responseInterceptors.push(interceptor);
    }
    
    // Process request interceptors
    processRequestInterceptors(config) {
        let processedConfig = config;
        for (const interceptor of this.requestInterceptors) {
            processedConfig = interceptor(processedConfig);
        }
        return processedConfig;
    }
    
    // Process response interceptors
    processResponseInterceptors(response) {
        let processedResponse = response;
        for (const interceptor of this.responseInterceptors) {
            processedResponse = interceptor(processedResponse);
        }
        return processedResponse;
    }
    
    // Make HTTP request
    async request(endpoint, options = {}) {
        const url = this.baseUrl + endpoint;
        const config = {
            method: options.method || 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                ...options.headers
            },
            ...options
        };
        
        // Add auth token if available
        const token = this.getAuthToken();
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        
        // Process request interceptors
        const processedConfig = this.processRequestInterceptors(config);
        
        // Set timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.timeout);
        processedConfig.signal = controller.signal;
        
        try {
            let response = await fetch(url, processedConfig);
            clearTimeout(timeoutId);
            
            // Handle response
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            
            let data = await response.json();
            
            // Process response interceptors
            data = this.processResponseInterceptors(data);
            
            return {
                success: true,
                data: data,
                status: response.status
            };
        } catch (error) {
            if (error.name === 'AbortError') {
                return {
                    success: false,
                    error: 'Request timeout',
                    status: 408
                };
            }
            
            // Retry logic
            if (this.retryAttempts > 0) {
                this.retryAttempts--;
                return this.request(endpoint, options);
            }
            
            return {
                success: false,
                error: error.message,
                status: error.status || 500
            };
        }
    }
    
    // GET request
    async get(endpoint, params = {}) {
        const queryString = new URLSearchParams(params).toString();
        const url = queryString ? `${endpoint}?${queryString}` : endpoint;
        return this.request(url, { method: 'GET' });
    }
    
    // POST request
    async post(endpoint, data = {}) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }
    
    // PUT request
    async put(endpoint, data = {}) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }
    
    // DELETE request
    async delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    }
    
    // Upload file
    async upload(endpoint, file, additionalData = {}) {
        const formData = new FormData();
        formData.append('file', file);
        
        for (const [key, value] of Object.entries(additionalData)) {
            formData.append(key, value);
        }
        
        const url = this.baseUrl + endpoint;
        const token = this.getAuthToken();
        
        const headers = {};
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }
        
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: headers,
                body: formData
            });
            
            const data = await response.json();
            
            return {
                success: response.ok,
                data: data,
                status: response.status
            };
        } catch (error) {
            return {
                success: false,
                error: error.message,
                status: 500
            };
        }
    }
    
    // Get auth token
    getAuthToken() {
        return localStorage.getItem('token') || sessionStorage.getItem('token');
    }
    
    // Set auth token
    setAuthToken(token, remember = false) {
        const storage = remember ? localStorage : sessionStorage;
        storage.setItem('token', token);
    }
    
    // Remove auth token
    removeAuthToken() {
        localStorage.removeItem('token');
        sessionStorage.removeItem('token');
    }
}

// Create and export API client instance
const apiClient = new ApiClient();

// Add default request interceptor
apiClient.addRequestInterceptor((config) => {
    // Add timestamp to prevent caching
    if (config.method === 'GET') {
        const url = new URL(config.url, window.location.origin);
        url.searchParams.append('_t', Date.now());
        config.url = url.pathname + url.search;
    }
    return config;
});

// Add default response interceptor
apiClient.addResponseInterceptor((response) => {
    // Handle authentication errors
    if (response.error === 'Unauthorized' || response.status === 401) {
        AuthGuard.redirectToLogin();
    }
    return response;
});