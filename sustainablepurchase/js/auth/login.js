/**
 * Login Module
 * @description Handles user login functionality
 */

const Login = {
    // DOM Elements
    elements: {
        form: null,
        emailInput: null,
        passwordInput: null,
        submitBtn: null,
        rememberCheckbox: null
    },
    
    // Initialize login module
    init: function() {
        this.cacheElements();
        this.bindEvents();
        this.checkRememberedUser();
    },
    
    // Cache DOM elements
    cacheElements: function() {
        this.elements.form = document.getElementById('loginForm');
        this.elements.emailInput = document.getElementById('email');
        this.elements.passwordInput = document.getElementById('password');
        this.elements.submitBtn = document.querySelector('#loginForm button[type="submit"]');
        this.elements.rememberCheckbox = document.getElementById('remember');
    },
    
    // Bind event listeners
    bindEvents: function() {
        if (this.elements.form) {
            this.elements.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }
        
        if (this.elements.emailInput) {
            this.elements.emailInput.addEventListener('blur', () => this.validateEmail());
        }
        
        if (this.elements.passwordInput) {
            this.elements.passwordInput.addEventListener('blur', () => this.validatePassword());
        }
    },
    
    // Handle form submission
    handleSubmit: async function(e) {
        e.preventDefault();
        
        // Validate form
        if (!this.validateForm()) {
            return;
        }
        
        // Show loading state
        this.setLoading(true);
        
        // Get form data
        const formData = {
            email: this.elements.emailInput.value,
            password: this.elements.passwordInput.value,
            remember: this.elements.rememberCheckbox ? this.elements.rememberCheckbox.checked : false
        };
        
        try {
            // Send login request
            const response = await fetch(Config.getApiUrl('/auth/login.php'), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
            
            const data = await response.json();
            
            if (data.success) {
                // Save user data if remember me is checked
                if (formData.remember) {
                    this.saveUserSession(data.user);
                }
                
                // Show success message
                App.showToast('Success!', 'Login successful! Redirecting...', 'success');
                
                // Redirect to dashboard
                setTimeout(() => {
                    window.location.href = '/sustainable-site/dashboard.php';
                }, 1500);
            } else {
                this.showError(data.error || 'Login failed. Please try again.');
                this.setLoading(false);
            }
        } catch (error) {
            console.error('Login error:', error);
            this.showError('Network error. Please check your connection.');
            this.setLoading(false);
        }
    },
    
    // Validate email
    validateEmail: function() {
        const email = this.elements.emailInput.value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!email) {
            this.showFieldError('email', 'Email is required');
            return false;
        } else if (!emailRegex.test(email)) {
            this.showFieldError('email', 'Please enter a valid email address');
            return false;
        } else {
            this.clearFieldError('email');
            return true;
        }
    },
    
    // Validate password
    validatePassword: function() {
        const password = this.elements.passwordInput.value;
        
        if (!password) {
            this.showFieldError('password', 'Password is required');
            return false;
        } else if (password.length < 6) {
            this.showFieldError('password', 'Password must be at least 6 characters');
            return false;
        } else {
            this.clearFieldError('password');
            return true;
        }
    },
    
    // Validate entire form
    validateForm: function() {
        const isEmailValid = this.validateEmail();
        const isPasswordValid = this.validatePassword();
        return isEmailValid && isPasswordValid;
    },
    
    // Show field error
    showFieldError: function(field, message) {
        const input = this.elements[`${field}Input`];
        const errorDiv = document.getElementById(`${field}Error`) || this.createErrorElement(field);
        
        input.classList.add('error');
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
    },
    
    // Clear field error
    clearFieldError: function(field) {
        const input = this.elements[`${field}Input`];
        const errorDiv = document.getElementById(`${field}Error`);
        
        if (input) input.classList.remove('error');
        if (errorDiv) {
            errorDiv.textContent = '';
            errorDiv.style.display = 'none';
        }
    },
    
    // Create error element
    createErrorElement: function(field) {
        const errorDiv = document.createElement('div');
        errorDiv.id = `${field}Error`;
        errorDiv.className = 'error-message';
        this.elements[`${field}Input`].parentNode.appendChild(errorDiv);
        return errorDiv;
    },
    
    // Show general error
    showError: function(message) {
        const errorDiv = document.getElementById('formError') || this.createGeneralError();
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
        
        setTimeout(() => {
            errorDiv.style.display = 'none';
        }, 5000);
    },
    
    // Create general error element
    createGeneralError: function() {
        const errorDiv = document.createElement('div');
        errorDiv.id = 'formError';
        errorDiv.className = 'alert alert-error';
        this.elements.form.insertBefore(errorDiv, this.elements.form.firstChild);
        return errorDiv;
    },
    
    // Set loading state
    setLoading: function(isLoading) {
        if (isLoading) {
            this.elements.submitBtn.disabled = true;
            this.elements.submitBtn.classList.add('loading');
            const originalText = this.elements.submitBtn.textContent;
            this.elements.submitBtn.dataset.originalText = originalText;
            this.elements.submitBtn.innerHTML = '<span class="spinner"></span> Logging in...';
        } else {
            this.elements.submitBtn.disabled = false;
            this.elements.submitBtn.classList.remove('loading');
            this.elements.submitBtn.textContent = this.elements.submitBtn.dataset.originalText || 'Login';
        }
    },
    
    // Save user session
    saveUserSession: function(user) {
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('token', user.token);
    },
    
    // Check for remembered user
    checkRememberedUser: function() {
        const rememberedUser = localStorage.getItem('user');
        if (rememberedUser && this.elements.emailInput) {
            const user = JSON.parse(rememberedUser);
            this.elements.emailInput.value = user.email || '';
            if (this.elements.rememberCheckbox) {
                this.elements.rememberCheckbox.checked = true;
            }
        }
    },
    
    // Clear remembered user
    clearRememberedUser: function() {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
    }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => Login.init());