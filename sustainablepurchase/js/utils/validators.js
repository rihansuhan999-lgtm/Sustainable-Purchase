/**
 * Validators Module
 * @description Form validation utilities
 */

const Validators = {
    // Validate email
    email: function(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },
    
    // Validate phone number
    phone: function(phone) {
        const regex = /^[\+]?[(]?[0-9]{1,3}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,4}[-\s\.]?[0-9]{1,9}$/;
        return regex.test(phone);
    },
    
    // Validate URL
    url: function(url) {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    },
    
    // Validate password strength
    passwordStrength: function(password) {
        const strength = {
            score: 0,
            hasUpperCase: /[A-Z]/.test(password),
            hasLowerCase: /[a-z]/.test(password),
            hasNumbers: /\d/.test(password),
            hasSpecialChars: /[^A-Za-z0-9]/.test(password),
            isLongEnough: password.length >= 8
        };
        
        if (strength.hasUpperCase) strength.score++;
        if (strength.hasLowerCase) strength.score++;
        if (strength.hasNumbers) strength.score++;
        if (strength.hasSpecialChars) strength.score++;
        if (strength.isLongEnough) strength.score++;
        
        return strength;
    },
    
    // Validate username
    username: function(username) {
        const regex = /^[a-zA-Z0-9_]{3,20}$/;
        return regex.test(username);
    },
    
    // Validate required field
    required: function(value) {
        return value !== null && value !== undefined && value.toString().trim() !== '';
    },
    
    // Validate min length
    minLength: function(value, length) {
        return value.length >= length;
    },
    
    // Validate max length
    maxLength: function(value, length) {
        return value.length <= length;
    },
    
    // Validate numeric
    numeric: function(value) {
        return !isNaN(parseFloat(value)) && isFinite(value);
    },
    
    // Validate integer
    integer: function(value) {
        return Number.isInteger(Number(value));
    },
    
    // Validate between range
    between: function(value, min, max) {
        const num = parseFloat(value);
        return num >= min && num <= max;
    },
    
    // Validate date
    date: function(date) {
        return !isNaN(Date.parse(date));
    },
    
    // Validate future date
    futureDate: function(date) {
        return new Date(date) > new Date();
    },
    
    // Validate past date
    pastDate: function(date) {
        return new Date(date) < new Date();
    },
    
    // Validate credit card
    creditCard: function(cardNumber) {
        // Luhn algorithm
        const sanitized = cardNumber.replace(/\D/g, '');
        let sum = 0;
        let isEven = false;
        
        for (let i = sanitized.length - 1; i >= 0; i--) {
            let digit = parseInt(sanitized.charAt(i), 10);
            
            if (isEven) {
                digit *= 2;
                if (digit > 9) digit -= 9;
            }
            
            sum += digit;
            isEven = !isEven;
        }
        
        return sum % 10 === 0;
    },
    
    // Validate CVV
    cvv: function(cvv) {
        const regex = /^[0-9]{3,4}$/;
        return regex.test(cvv);
    },
    
    // Validate postal code
    postalCode: function(code, country = 'US') {
        const patterns = {
            US: /^\d{5}(-\d{4})?$/,
            UK: /^[A-Z]{1,2}\d[A-Z\d]? \d[A-Z]{2}$/i,
            CA: /^[A-Z]\d[A-Z] \d[A-Z]\d$/i,
            AU: /^\d{4}$/,
            DE: /^\d{5}$/,
            FR: /^\d{5}$/,
            IT: /^\d{5}$/,
            ES: /^\d{5}$/
        };
        
        const pattern = patterns[country] || patterns.US;
        return pattern.test(code);
    },
    
    // Validate form data
    validateForm: function(data, rules) {
        const errors = {};
        
        for (const [field, ruleSet] of Object.entries(rules)) {
            const value = data[field];
            const rulesList = ruleSet.split('|');
            
            for (const rule of rulesList) {
                if (rule === 'required' && !this.required(value)) {
                    errors[field] = `${this.humanize(field)} is required`;
                    break;
                }
                
                if (rule.startsWith('min:')) {
                    const length = parseInt(rule.split(':')[1]);
                    if (value && !this.minLength(value, length)) {
                        errors[field] = `${this.humanize(field)} must be at least ${length} characters`;
                        break;
                    }
                }
                
                if (rule.startsWith('max:')) {
                    const length = parseInt(rule.split(':')[1]);
                    if (value && !this.maxLength(value, length)) {
                        errors[field] = `${this.humanize(field)} must not exceed ${length} characters`;
                        break;
                    }
                }
                
                if (rule === 'email' && value && !this.email(value)) {
                    errors[field] = `Please enter a valid email address`;
                    break;
                }
                
                if (rule === 'numeric' && value && !this.numeric(value)) {
                    errors[field] = `${this.humanize(field)} must be a number`;
                    break;
                }
                
                if (rule === 'integer' && value && !this.integer(value)) {
                    errors[field] = `${this.humanize(field)} must be an integer`;
                    break;
                }
            }
        }
        
        return errors;
    },
    
    // Humanize field name
    humanize: function(str) {
        return str
            .replace(/_/g, ' ')
            .replace(/([A-Z])/g, ' $1')
            .replace(/^./, (match) => match.toUpperCase());
    }
};