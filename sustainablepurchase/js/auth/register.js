/**
 * Registration Module
 * @description Handles user registration functionality
 */

const Register = {
    // DOM Elements
    elements: {
        form: null,
        firstName: null,
        lastName: null,
        username: null,
        email: null,
        password: null,
        confirmPassword: null,
        terms: null,
        submitBtn: null
    },
    
    // Password strength levels
    strengthLevels: {
        weak: { text: 'Weak', class: 'weak', score: 1 },
        medium: { text: 'Medium', class: 'medium', score: 2 },
        strong: { text: 'Strong', class: 'strong', score: 3 },
        veryStrong: { text: 'Very Strong', class: 'very-strong', score: 4 }
    },
    
    // Initialize registration module
    init: function() {
        this.cacheElements();
        this.bindEvents();
        this.setupPasswordStrength();
        this.setupUsernameAvailability();
    },
    
    // Cache DOM elements
    cacheElements: function() {
        this.elements.form = document.getElementById('registerForm');
        this.elements.firstName = document.getElementById('first_name');
        this.elements.lastName = document.getElementById('last_name');
        this.elements.username = document.getElementById('username');
        this.elements.email = document.getElementById('email');
        this.elements.password = document.getElementById('password');
        this.elements.confirmPassword = document.getElementById('confirm_password');
        this.elements.terms = document.getElementById('terms');
        this.elements.submitBtn = document.querySelector('#registerForm button[type="submit"]');
    },
    
    // Bind event listeners
    bindEvents: function() {
        if (this.elements.form) {
            this.elements.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }
        
        // Real-time validation
        if (this.elements.firstName) {
            this.elements.firstName.addEventListener('blur', () => this.validateField('first_name'));
        }
        
        if (this.elements.lastName) {
            this.elements.lastName.addEventListener('blur', () => this.validateField('last_name'));
        }
        
        if (this.elements.username) {
            this.elements.username.addEventListener('blur', () => this.validateUsername());
        }
        
        if (this.elements.email) {
            this.elements.email.addEventListener('blur', () => this.validateEmail());
        }
        
        if (this.elements.password) {
            this.elements.password.addEventListener('input', () => this.checkPasswordStrength());
            this.elements.password.addEventListener('blur', () => this.validatePassword());
        }
        
        if (this.elements.confirmPassword) {
            this.elements.confirmPassword.addEventListener('input', () => this.validateConfirmPassword());
        }
    },
    
    // Setup password strength meter
    setupPasswordStrength: function() {
        const strengthDiv = document.createElement('div');
        strengthDiv.className = 'password-strength-meter';
        strengthDiv.innerHTML = `
            <div class="strength-bar"></div>
            <div class="strength-text"></div>
        `;
        
        if (this.elements.password) {
            this.elements.password.parentNode.appendChild(strengthDiv);
            this.strengthElements = {
                bar: strengthDiv.querySelector('.strength-bar'),
                text: strengthDiv.querySelector('.strength-text')
            };
        }
    },
    
    // Setup username availability check
    setupUsernameAvailability: function() {
        const availabilityDiv = document.createElement('div');
        availabilityDiv.className = 'username-availability';
        
        if (this.elements.username) {
            this.elements.username.parentNode.appendChild(availabilityDiv);
            this.usernameAvailabilityDiv = availabilityDiv;
        }
    },
    
    // Handle form submission
    handleSubmit: async function(e) {
        e.preventDefault();
        
        // Validate all fields
        if (!this.validateForm()) {
            return;
        }
        
        // Set loading state
        this.setLoading(true);
        
        // Get form data
        const formData = new FormData(this.elements.form);
        
        try {
            const response = await fetch(Config.getApiUrl('/auth/register.php'), {
                method: 'POST',
                body: formData
            });
            
            const data = await response.json();
            
            if (data.success) {
                App.showToast('Success!', 'Registration successful! Redirecting to login...', 'success');
                
                setTimeout(() => {
                    window.location.href = '/sustainable-site/login.php';
                }, 2000);
            } else {
                this.showErrors(data.errors || { general: 'Registration failed. Please try again.' });
                this.setLoading(false);
            }
        } catch (error) {
            console.error('Registration error:', error);
            this.showErrors({ general: 'Network error. Please check your connection.' });
            this.setLoading(false);
        }
    },
    
    // Validate individual field
    validateField: function(field) {
        let isValid = true;
        let errorMessage = '';
        
        switch(field) {
            case 'first_name':
                if (!this.elements.firstName.value) {
                    isValid = false;
                    errorMessage = 'First name is required';
                } else if (this.elements.firstName.value.length < 2) {
                    isValid = false;
                    errorMessage = 'First name must be at least 2 characters';
                }
                break;
                
            case 'last_name':
                if (!this.elements.lastName.value) {
                    isValid = false;
                    errorMessage = 'Last name is required';
                } else if (this.elements.lastName.value.length < 2) {
                    isValid = false;
                    errorMessage = 'Last name must be at least 2 characters';
                }
                break;
        }
        
        if (!isValid) {
            this.showFieldError(field, errorMessage);
        } else {
            this.clearFieldError(field);
        }
        
        return isValid;
    },
    
    // Validate username
    validateUsername: async function() {
        const username = this.elements.username.value;
        
        if (!username) {
            this.showFieldError('username', 'Username is required');
            return false;
        }
        
        if (username.length < 3 || username.length > 20) {
            this.showFieldError('username', 'Username must be between 3 and 20 characters');
            return false;
        }
        
        if (!/^[a-zA-Z0-9_]+$/.test(username)) {
            this.showFieldError('username', 'Username can only contain letters, numbers, and underscores');
            return false;
        }
        
        // Check username availability
        try {
            const response = await fetch(`${Config.api.baseUrl}/user/check-username.php?username=${username}`);
            const data = await response.json();
            
            if (!data.available) {
                this.showFieldError('username', 'Username is already taken');
                return false;
            }
        } catch (error) {
            console.error('Username check error:', error);
        }
        
        this.clearFieldError('username');
        if (this.usernameAvailabilityDiv) {
            this.usernameAvailabilityDiv.textContent = '✓ Username available';
            this.usernameAvailabilityDiv.className = 'username-availability available';
        }
        
        return true;
    },
    
    // Validate email
    validateEmail: async function() {
        const email = this.elements.email.value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!email) {
            this.showFieldError('email', 'Email is required');
            return false;
        }
        
        if (!emailRegex.test(email)) {
            this.showFieldError('email', 'Please enter a valid email address');
            return false;
        }
        
        // Check email availability
        try {
            const response = await fetch(`${Config.api.baseUrl}/user/check-email.php?email=${email}`);
            const data = await response.json();
            
            if (!data.available) {
                this.showFieldError('email', 'Email is already registered');
                return false;
            }
        } catch (error) {
            console.error('Email check error:', error);
        }
        
        this.clearFieldError('email');
        return true;
    },
    
    // Validate password
    validatePassword: function() {
        const password = this.elements.password.value;
        
        if (!password) {
            this.showFieldError('password', 'Password is required');
            return false;
        }
        
        if (password.length < 8) {
            this.showFieldError('password', 'Password must be at least 8 characters');
            return false;
        }
        
        if (!/[A-Z]/.test(password)) {
            this.showFieldError('password', 'Password must contain at least one uppercase letter');
            return false;
        }
        
        if (!/[a-z]/.test(password)) {
            this.showFieldError('password', 'Password must contain at least one lowercase letter');
            return false;
        }
        
        if (!/[0-9]/.test(password)) {
            this.showFieldError('password', 'Password must contain at least one number');
            return false;
        }
        
        this.clearFieldError('password');
        return true;
    },
    
    // Check password strength
    checkPasswordStrength: function() {
        const password = this.elements.password.value;
        let strength = 0;
        
        if (password.length >= 8) strength++;
        if (password.length >= 12) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        
        let level;
        if (strength <= 2) level = this.strengthLevels.weak;
        else if (strength <= 3) level = this.strengthLevels.medium;
        else if (strength <= 5) level = this.strengthLevels.strong;
        else level = this.strengthLevels.veryStrong;
        
        if (this.strengthElements) {
            this.strengthElements.bar.className = `strength-bar ${level.class}`;
            this.strengthElements.text.textContent = `Password strength: ${level.text}`;
            this.strengthElements.text.className = `strength-text ${level.class}`;
        }
        
        return level;
    },
    
    // Validate confirm password
    validateConfirmPassword: function() {
        const password = this.elements.password.value;
        const confirmPassword = this.elements.confirmPassword.value;
        
        if (password !== confirmPassword) {
            this.showFieldError('confirm_password', 'Passwords do not match');
            return false;
        }
        
        this.clearFieldError('confirm_password');
        return true;
    },
    
    // Validate terms acceptance
    validateTerms: function() {
        if (!this.elements.terms.checked) {
            this.showFieldError('terms', 'You must agree to the Terms of Service');
            return false;
        }
        
        this.clearFieldError('terms');
        return true;
    },
    
    // Validate entire form
    validateForm: async function() {
        const isValidFirstName = this.validateField('first_name');
        const isValidLastName = this.validateField('last_name');
        const isValidUsername = await this.validateUsername();
        const isValidEmail = await this.validateEmail();
        const isValidPassword = this.validatePassword();
        const isValidConfirmPassword = this.validateConfirmPassword();
        const isValidTerms = this.validateTerms();
        
        return isValidFirstName && isValidLastName && isValidUsername && 
               isValidEmail && isValidPassword && isValidConfirmPassword && isValidTerms;
    },
    
    // Show field error
    showFieldError: function(field, message) {
        const input = this.elements[field];
        const errorDiv = document.getElementById(`${field}Error`) || this.createErrorElement(field);
        
        if (input) input.classList.add('error');
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
    },
    
    // Clear field error
    clearFieldError: function(field) {
        const input = this.elements[field];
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
        
        const input = this.elements[field];
        if (input && input.parentNode) {
            input.parentNode.appendChild(errorDiv);
        } else if (field === 'terms' && this.elements.terms) {
            this.elements.terms.parentNode.appendChild(errorDiv);
        }
        
        return errorDiv;
    },
    
    // Show multiple errors
    showErrors: function(errors) {
        for (const [field, message] of Object.entries(errors)) {
            if (field === 'general') {
                const errorDiv = document.getElementById('formError') || this.createGeneralError();
                errorDiv.textContent = message;
                errorDiv.style.display = 'block';
            } else {
                this.showFieldError(field, message);
            }
        }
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
            this.elements.submitBtn.innerHTML = '<span class="spinner"></span> Creating account...';
        } else {
            this.elements.submitBtn.disabled = false;
            this.elements.submitBtn.classList.remove('loading');
            this.elements.submitBtn.textContent = 'Create Account';
        }
    }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => Register.init());