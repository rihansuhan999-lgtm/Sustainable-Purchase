<?php
// includes/auth/register-form.php
// This is a reusable registration form component
?>

<div class="register-form-container">
    <form method="POST" action="<?php echo BASE_URL; ?>/register.php" class="register-form" id="registerForm" enctype="multipart/form-data">
        <!-- CSRF Token -->
        <input type="hidden" name="csrf_token" value="<?php echo generateCSRFToken(); ?>">
        
        <div class="form-row">
            <div class="form-group col-6">
                <label for="first_name">
                    <i class="user-icon"></i>
                    First Name
                </label>
                <input 
                    type="text" 
                    id="first_name" 
                    name="first_name" 
                    class="form-control" 
                    placeholder="Enter first name"
                    value="<?php echo isset($_POST['first_name']) ? htmlspecialchars($_POST['first_name']) : ''; ?>"
                    required
                    autocomplete="given-name"
                >
            </div>
            
            <div class="form-group col-6">
                <label for="last_name">
                    Last Name
                </label>
                <input 
                    type="text" 
                    id="last_name" 
                    name="last_name" 
                    class="form-control" 
                    placeholder="Enter last name"
                    value="<?php echo isset($_POST['last_name']) ? htmlspecialchars($_POST['last_name']) : ''; ?>"
                    required
                    autocomplete="family-name"
                >
            </div>
        </div>
        
        <div class="form-group">
            <label for="username">
                <i class="at-icon"></i>
                Username
            </label>
            <input 
                type="text" 
                id="username" 
                name="username" 
                class="form-control" 
                placeholder="Choose a username"
                value="<?php echo isset($_POST['username']) ? htmlspecialchars($_POST['username']) : ''; ?>"
                required
                autocomplete="username"
                pattern="[a-zA-Z0-9_]{3,20}"
                title="Username must be 3-20 characters and can contain letters, numbers, and underscores"
            >
            <small class="form-text text-muted">Username must be 3-20 characters (letters, numbers, underscores)</small>
            <div class="username-availability"></div>
        </div>
        
        <div class="form-group">
            <label for="email">
                <i class="email-icon"></i>
                Email Address
            </label>
            <input 
                type="email" 
                id="email" 
                name="email" 
                class="form-control" 
                placeholder="Enter your email"
                value="<?php echo isset($_POST['email']) ? htmlspecialchars($_POST['email']) : ''; ?>"
                required
                autocomplete="email"
            >
            <small class="form-text text-muted">We'll send a verification email to this address</small>
        </div>
        
        <div class="form-group">
            <label for="password">
                <i class="lock-icon"></i>
                Password
            </label>
            <div class="password-wrapper">
                <input 
                    type="password" 
                    id="password" 
                    name="password" 
                    class="form-control" 
                    placeholder="Create a strong password"
                    required
                    autocomplete="new-password"
                    minlength="8"
                >
                <button type="button" class="toggle-password" data-target="password">
                    <span class="eye-icon">👁️</span>
                </button>
            </div>
            <div class="password-strength">
                <div class="strength-bar"></div>
                <div class="strength-text"></div>
            </div>
            <small class="form-text text-muted">
                Password must be at least 8 characters and include uppercase, lowercase, and numbers
            </small>
        </div>
        
        <div class="form-group">
            <label for="confirm_password">
                <i class="lock-icon"></i>
                Confirm Password
            </label>
            <div class="password-wrapper">
                <input 
                    type="password" 
                    id="confirm_password" 
                    name="confirm_password" 
                    class="form-control" 
                    placeholder="Confirm your password"
                    required
                    autocomplete="off"
                >
                <button type="button" class="toggle-password" data-target="confirm_password">
                    <span class="eye-icon">👁️</span>
                </button>
            </div>
        </div>
        
        <div class="form-group">
            <label for="phone">
                <i class="phone-icon"></i>
                Phone Number (Optional)
            </label>
            <input 
                type="tel" 
                id="phone" 
                name="phone" 
                class="form-control" 
                placeholder="+1 234 567 8900"
                value="<?php echo isset($_POST['phone']) ? htmlspecialchars($_POST['phone']) : ''; ?>"
                autocomplete="tel"
            >
        </div>
        
        <div class="form-group">
            <label for="avatar">
                <i class="image-icon"></i>
                Profile Picture (Optional)
            </label>
            <input 
                type="file" 
                id="avatar" 
                name="avatar" 
                class="form-control-file" 
                accept="image/jpeg,image/png,image/gif"
            >
            <small class="form-text text-muted">Max file size: 2MB. Allowed formats: JPG, PNG, GIF</small>
        </div>
        
        <div class="form-group form-check">
            <input 
                type="checkbox" 
                id="terms" 
                name="terms" 
                class="form-check-input"
                required
            >
            <label for="terms" class="form-check-label">
                I agree to the <a href="<?php echo BASE_URL; ?>/terms.php" target="_blank">Terms of Service</a> and 
                <a href="<?php echo BASE_URL; ?>/privacy.php" target="_blank">Privacy Policy</a>
            </label>
        </div>
        
        <div class="form-group form-check">
            <input 
                type="checkbox" 
                id="newsletter" 
                name="newsletter" 
                class="form-check-input"
                value="1"
                checked
            >
            <label for="newsletter" class="form-check-label">
                Subscribe to our newsletter for sustainable tips and offers
            </label>
        </div>
        
        <div class="form-actions">
            <button type="submit" class="btn btn-primary btn-block" id="registerBtn">
                <span class="btn-text">Create Account</span>
                <span class="btn-loader" style="display: none;">Creating account...</span>
            </button>
        </div>
        
        <div class="form-footer">
            <p>By creating an account, you agree to our terms and privacy policy.</p>
        </div>
    </form>
    
    <div class="login-prompt">
        <p>Already have an account? <a href="<?php echo BASE_URL; ?>/login.php">Sign in here</a></p>
    </div>
</div>

<style>
.register-form-container {
    max-width: 600px;
    margin: 0 auto;
    padding: 30px;
    background: var(--bg-primary);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-lg);
}

.form-row {
    display: flex;
    gap: var(--spacing-md);
    margin-bottom: var(--spacing-md);
}

.form-row .form-group {
    flex: 1;
    margin-bottom: 0;
}

.form-group {
    margin-bottom: var(--spacing-lg);
}

.form-group.col-6 {
    width: 50%;
}

label {
    display: block;
    margin-bottom: var(--spacing-sm);
    font-weight: var(--font-weight-medium);
    color: var(--text-primary);
}

.form-control {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    transition: all var(--transition-fast);
}

.form-control:focus {
    outline: none;
    border-color: var(--primary-color);
    box-shadow: 0 0 0 3px rgba(46, 204, 113, 0.1);
}

.form-control-file {
    display: block;
    width: 100%;
    padding: 6px 0;
}

.password-wrapper {
    position: relative;
}

.toggle-password {
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    cursor: pointer;
    padding: 5px;
    font-size: 18px;
}

.password-strength {
    margin-top: var(--spacing-sm);
}

.strength-bar {
    height: 4px;
    background: var(--border-color);
    border-radius: var(--radius-sm);
    overflow: hidden;
    transition: all var(--transition-fast);
}

.strength-bar.weak {
    width: 33%;
    background: var(--danger-color);
}

.strength-bar.medium {
    width: 66%;
    background: var(--warning-color);
}

.strength-bar.strong {
    width: 100%;
    background: var(--success-color);
}

.strength-text {
    font-size: var(--font-size-xs);
    margin-top: var(--spacing-xs);
}

.username-availability {
    font-size: var(--font-size-sm);
    margin-top: var(--spacing-xs);
}

.username-availability.available {
    color: var(--success-color);
}

.username-availability.taken {
    color: var(--danger-color);
}

.form-check {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
}

.form-check-input {
    width: 18px;
    height: 18px;
    cursor: pointer;
}

.form-check-label {
    margin-bottom: 0;
    cursor: pointer;
}

.form-check-label a {
    color: var(--primary-color);
    text-decoration: none;
}

.form-check-label a:hover {
    text-decoration: underline;
}

.btn-block {
    width: 100%;
}

.form-footer {
    text-align: center;
    margin-top: var(--spacing-lg);
    padding-top: var(--spacing-md);
    border-top: 1px solid var(--border-color);
    font-size: var(--font-size-sm);
    color: var(--text-secondary);
}

.login-prompt {
    text-align: center;
    margin-top: var(--spacing-xl);
    padding-top: var(--spacing-lg);
    border-top: 1px solid var(--border-color);
}

.login-prompt a {
    color: var(--primary-color);
    text-decoration: none;
    font-weight: var(--font-weight-semibold);
}

.login-prompt a:hover {
    text-decoration: underline;
}

/* Form validation styles */
.form-control.error {
    border-color: var(--danger-color);
}

.form-control.success {
    border-color: var(--success-color);
}

.error-message {
    color: var(--danger-color);
    font-size: var(--font-size-sm);
    margin-top: var(--spacing-xs);
}

/* Loading state */
.btn.loading {
    opacity: 0.7;
    cursor: not-allowed;
}

.btn-loader {
    display: inline-block;
    width: 20px;
    height: 20px;
    border: 2px solid var(--border-color);
    border-top-color: var(--primary-color);
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
}

/* Tooltips */
.tooltip-icon {
    display: inline-block;
    width: 16px;
    height: 16px;
    background: var(--gray-color);
    color: white;
    border-radius: 50%;
    text-align: center;
    font-size: 12px;
    cursor: help;
    margin-left: var(--spacing-xs);
}

/* Responsive */
@media (max-width: 768px) {
    .register-form-container {
        padding: 20px;
        margin: 0 15px;
    }
    
    .form-row {
        flex-direction: column;
        gap: var(--spacing-md);
    }
    
    .form-group.col-6 {
        width: 100%;
    }
    
    .social-buttons {
        flex-direction: column;
    }
}

/* Animation */
@keyframes spin {
    to { transform: rotate(360deg); }
}

@keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
}

.form-control.error {
    animation: shake 0.3s ease-in-out;
}
</style>

<?php
// Note: The password strength checker and username availability checker
// would typically use AJAX, but since no JS is allowed, these are
// just UI enhancements. The actual validation happens on the server side.
?>