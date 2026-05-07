<?php
// includes/auth/login-form.php
// This is a reusable login form component that can be included in any page
?>

<div class="login-form-container">
    <form method="POST" action="<?php echo BASE_URL; ?>/login.php" class="login-form" id="loginForm">
        <!-- CSRF Token for security -->
        <input type="hidden" name="csrf_token" value="<?php echo generateCSRFToken(); ?>">
        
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
                autofocus
            >
            <small class="form-text text-muted">We'll never share your email with anyone else.</small>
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
                    placeholder="Enter your password"
                    required
                    autocomplete="current-password"
                >
                <button type="button" class="toggle-password" data-target="password">
                    <span class="eye-icon">👁️</span>
                </button>
            </div>
        </div>
        
        <div class="form-group form-check">
            <input 
                type="checkbox" 
                id="remember" 
                name="remember" 
                class="form-check-input"
                value="1"
            >
            <label for="remember" class="form-check-label">
                Remember me
            </label>
        </div>
        
        <div class="form-actions">
            <button type="submit" class="btn btn-primary btn-block">
                <span class="btn-text">Sign In</span>
                <span class="btn-loader" style="display: none;">Loading...</span>
            </button>
        </div>
        
        <div class="form-footer">
            <a href="<?php echo BASE_URL; ?>/forgot-password.php" class="forgot-password">
                Forgot your password?
            </a>
        </div>
        
        <div class="social-login">
            <div class="divider">
                <span>Or continue with</span>
            </div>
            <div class="social-buttons">
                <button type="button" class="btn-social btn-google">
                    Google
                </button>
                <button type="button" class="btn-social btn-facebook">
                    Facebook
                </button>
            </div>
        </div>
    </form>
    
    <div class="register-prompt">
        <p>Don't have an account? <a href="<?php echo BASE_URL; ?>/register.php">Create one now</a></p>
    </div>
</div>

<style>
.login-form-container {
    max-width: 450px;
    margin: 0 auto;
    padding: 30px;
    background: var(--bg-primary);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-lg);
}

.login-form .form-group {
    margin-bottom: var(--spacing-lg);
}

.login-form label {
    display: block;
    margin-bottom: var(--spacing-sm);
    font-weight: var(--font-weight-medium);
    color: var(--text-primary);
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

.btn-block {
    width: 100%;
}

.form-footer {
    text-align: center;
    margin-top: var(--spacing-lg);
    padding-top: var(--spacing-md);
    border-top: 1px solid var(--border-color);
}

.forgot-password {
    color: var(--primary-color);
    text-decoration: none;
    font-size: var(--font-size-sm);
}

.forgot-password:hover {
    text-decoration: underline;
}

.social-login {
    margin-top: var(--spacing-xl);
}

.divider {
    text-align: center;
    position: relative;
    margin: var(--spacing-lg) 0;
}

.divider::before,
.divider::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 45%;
    height: 1px;
    background: var(--border-color);
}

.divider::before {
    left: 0;
}

.divider::after {
    right: 0;
}

.divider span {
    background: var(--bg-primary);
    padding: 0 var(--spacing-md);
    color: var(--text-secondary);
    font-size: var(--font-size-sm);
}

.social-buttons {
    display: flex;
    gap: var(--spacing-md);
    margin-top: var(--spacing-md);
}

.btn-social {
    flex: 1;
    padding: 10px;
    border: 1px solid var(--border-color);
    background: var(--bg-primary);
    border-radius: var(--radius-md);
    cursor: pointer;
    transition: all var(--transition-fast);
}

.btn-social:hover {
    background: var(--bg-secondary);
    transform: translateY(-2px);
}

.register-prompt {
    text-align: center;
    margin-top: var(--spacing-xl);
    padding-top: var(--spacing-lg);
    border-top: 1px solid var(--border-color);
}

.register-prompt a {
    color: var(--primary-color);
    text-decoration: none;
    font-weight: var(--font-weight-semibold);
}

.register-prompt a:hover {
    text-decoration: underline;
}

/* Error states */
.form-control.error {
    border-color: var(--danger-color);
}

.error-message {
    color: var(--danger-color);
    font-size: var(--font-size-sm);
    margin-top: var(--spacing-xs);
}

/* Success states */
.form-control.success {
    border-color: var(--success-color);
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

@keyframes spin {
    to { transform: rotate(360deg); }
}

/* Responsive */
@media (max-width: 768px) {
    .login-form-container {
        padding: 20px;
        margin: 0 15px;
    }
    
    .social-buttons {
        flex-direction: column;
    }
}
</style>

<script>
// PHP will not include JS, but here's a note for future JS implementation
// This form is designed to work without JavaScript, but can be enhanced with JS later
</script>

<?php
// Helper function for CSRF token
function generateCSRFToken() {
    if (!isset($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}
?>