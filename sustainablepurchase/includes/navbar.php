<?php
// includes/navbar.php
require_once __DIR__ . '/../config/session.php';
?>
<nav class="navbar">
    <div class="container">
        <a href="<?php echo BASE_URL; ?>/index.php" class="navbar-brand">🌱 SustainableFinder</a>
        
        <ul class="navbar-menu">
            <li><a href="<?php echo BASE_URL; ?>/index.php">Home</a></li>
            <li><a href="<?php echo BASE_URL; ?>/products.php">Products</a></li>
            <li><a href="<?php echo BASE_URL; ?>/learn.php">Learn</a></li>
            <li><a href="<?php echo BASE_URL; ?>/rewards.php">Rewards</a></li>
            <li><a href="<?php echo BASE_URL; ?>/about.php">About</a></li>
            <li><a href="<?php echo BASE_URL; ?>/contact.php">Contact</a></li>
        </ul>
        
        <div class="navbar-user">
            <?php if(Session::has('user_id')): ?>
                <span>Welcome, <?php echo htmlspecialchars(Session::get('full_name')); ?></span>
                <a href="<?php echo BASE_URL; ?>/dashboard.php" class="btn btn-secondary">Dashboard</a>
                <a href="<?php echo BASE_URL; ?>/logout.php" class="btn btn-danger">Logout</a>
            <?php else: ?>
                <a href="<?php echo BASE_URL; ?>/login.php" class="btn btn-secondary">Login</a>
                <a href="<?php echo BASE_URL; ?>/register.php" class="btn btn-primary">Register</a>
            <?php endif; ?>
        </div>
    </div>
</nav>