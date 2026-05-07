<?php
// login.php
require_once __DIR__ . '/controllers/AuthController.php';

if($_SERVER['REQUEST_METHOD'] == 'POST') {
    $auth = new AuthController();
    $auth->login();
}

$page_css = 'auth.css';
include __DIR__ . '/includes/header.php';
include __DIR__ . '/includes/navbar.php';
?>

<div class="auth-container">
    <div class="auth-card">
        <div class="auth-header">
            <h2>Login to Your Account</h2>
            <p>Access your sustainable journey</p>
        </div>
        
        <?php if($flash = Session::getFlash('error')): ?>
            <div class="alert alert-error"><?php echo htmlspecialchars($flash); ?></div>
        <?php endif; ?>
        
        <?php if($flash = Session::getFlash('success')): ?>
            <div class="alert alert-success"><?php echo htmlspecialchars($flash); ?></div>
        <?php endif; ?>
        
        <form method="POST" action="" class="auth-form">
            <div class="form-group">
                <label for="email">Email Address</label>
                <input type="email" id="email" name="email" class="form-control" required>
            </div>
            
            <div class="form-group">
                <label for="password">Password</label>
                <input type="password" id="password" name="password" class="form-control" required>
            </div>
            
            <button type="submit" class="btn btn-primary">Login</button>
        </form>
        
        <div class="auth-footer">
            <p>Don't have an account? <a href="<?php echo BASE_URL; ?>/register.php">Register here</a></p>
        </div>
    </div>
</div>

<?php include __DIR__ . '/includes/footer.php'; ?>