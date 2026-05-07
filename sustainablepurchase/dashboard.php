<?php
// dashboard.php
require_once __DIR__ . '/controllers/DashboardController.php';

$dashboardController = new DashboardController();
$data = $dashboardController->index();
$user = $data['user'];
$rewards = $data['rewards'];
$topProducts = $data['topProducts'];

$page_css = 'dashboard.css';
include __DIR__ . '/includes/header.php';
include __DIR__ . '/includes/navbar.php';
?>

<main>
    <div class="dashboard-header">
        <div class="container">
            <h1>Welcome, <?php echo htmlspecialchars($user['full_name']); ?>!</h1>
            <p>Track your sustainable impact</p>
        </div>
    </div>
    
    <div class="container">
        <div class="dashboard-stats">
            <div class="stat-card">
                <div class="stat-value"><?php echo number_format($user['points']); ?></div>
                <div class="stat-label">Eco Points</div>
            </div>
            <div class="stat-card">
                <div class="stat-value"><?php echo count($rewards); ?></div>
                <div class="stat-label">Rewards Redeemed</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">Member since</div>
                <div class="stat-label"><?php echo date('M Y', strtotime($user['created_at'])); ?></div>
            </div>
        </div>
        
        <h2 class="section-title">Your Redeemed Rewards</h2>
        <?php if(count($rewards) > 0): ?>
            <div class="rewards-list">
                <?php foreach($rewards as $reward): ?>
                    <div class="reward-item">
                        <div class="reward-info">
                            <h4><?php echo htmlspecialchars($reward['name']); ?></h4>
                            <p><?php echo htmlspecialchars($reward['description']); ?></p>
                            <div class="reward-date">Redeemed: <?php echo date('F j, Y', strtotime($reward['redeemed_at'])); ?></div>
                        </div>
                        <div class="reward-points">
                            <span class="sustainability-score">-<?php echo number_format($reward['points_spent']); ?> points</span>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        <?php else: ?>
            <p>You haven't redeemed any rewards yet. <a href="<?php echo BASE_URL; ?>/rewards.php">Browse rewards</a></p>
        <?php endif; ?>
        
        <h2 class="section-title">Recommended Products</h2>
        <div class="grid">
            <?php foreach($topProducts as $product): ?>
                <div class="card">
                    <img src="<?php echo BASE_URL . ($product['image_url'] ?? '/assets/images/placeholder.jpg'); ?>" 
                         alt="<?php echo htmlspecialchars($product['name']); ?>" 
                         style="width: 100%; height: 150px; object-fit: cover;">
                    <div class="card-body">
                        <h3><?php echo htmlspecialchars($product['name']); ?></h3>
                        <div class="sustainability-score">🌿 Score: <?php echo $product['sustainability_score']; ?>/100</div>
                        <div class="product-price">$<?php echo number_format($product['price'], 2); ?></div>
                        <a href="<?php echo BASE_URL; ?>/product-detail.php?id=<?php echo $product['id']; ?>" class="btn btn-primary">View</a>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</main>

<?php include __DIR__ . '/includes/footer.php'; ?>