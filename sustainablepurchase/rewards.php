<?php
// rewards.php
require_once __DIR__ . '/controllers/RewardController.php';
require_once __DIR__ . '/config/session.php';

$rewardController = new RewardController();
$rewards = $rewardController->index();

if(isset($_GET['redeem']) && is_numeric($_GET['redeem'])) {
    $rewardController->redeem($_GET['redeem']);
}

$page_css = 'rewards.css';
include __DIR__ . '/includes/header.php';
include __DIR__ . '/includes/navbar.php';
?>

<main class="container" style="margin: 40px auto;">
    <h1 style="text-align: center; margin-bottom: 20px;">Eco Rewards</h1>
    <p style="text-align: center; margin-bottom: 40px;">Redeem your points for sustainable rewards</p>
    
    <?php if(Session::has('user_id')): ?>
        <?php
        require_once __DIR__ . '/models/User.php';
        $userModel = new User();
        $user = $userModel->findById(Session::get('user_id'));
        ?>
        <div style="background: var(--primary-color); color: white; padding: 20px; border-radius: var(--border-radius); margin-bottom: 40px; text-align: center;">
            <h3>Your Points: <?php echo number_format($user['points']); ?> 🌿</h3>
        </div>
    <?php endif; ?>
    
    <?php if($flash = Session::getFlash('success')): ?>
        <div class="alert alert-success"><?php echo htmlspecialchars($flash); ?></div>
    <?php endif; ?>
    
    <?php if($flash = Session::getFlash('error')): ?>
        <div class="alert alert-error"><?php echo htmlspecialchars($flash); ?></div>
    <?php endif; ?>
    
    <div class="grid">
        <?php foreach($rewards as $reward): ?>
            <div class="card">
                <img src="<?php echo BASE_URL . ($reward['image_url'] ?? '/assets/images/reward-placeholder.jpg'); ?>" 
                     alt="<?php echo htmlspecialchars($reward['name']); ?>" 
                     style="width: 100%; height: 200px; object-fit: cover;">
                <div class="card-body">
                    <h3><?php echo htmlspecialchars($reward['name']); ?></h3>
                    <p><?php echo htmlspecialchars($reward['description']); ?></p>
                    <div class="sustainability-score" style="background: var(--primary-color); color: white;">
                        <?php echo number_format($reward['points_required']); ?> points required
                    </div>
                    
                    <?php if(Session::has('user_id')): ?>
                        <?php if($user['points'] >= $reward['points_required']): ?>
                            <a href="?redeem=<?php echo $reward['id']; ?>" class="btn btn-primary" style="margin-top: 15px;" onclick="return confirm('Redeem your points for this reward?')">
                                Redeem Now
                            </a>
                        <?php else: ?>
                            <button class="btn" disabled style="margin-top: 15px; background: var(--gray-color); cursor: not-allowed;">
                                Need <?php echo number_format($reward['points_required'] - $user['points']); ?> more points
                            </button>
                        <?php endif; ?>
                    <?php else: ?>
                        <a href="<?php echo BASE_URL; ?>/login.php" class="btn btn-secondary" style="margin-top: 15px;">
                            Login to Redeem
                        </a>
                    <?php endif; ?>
                </div>
            </div>
        <?php endforeach; ?>
    </div>
</main>

<?php include __DIR__ . '/includes/footer.php'; ?>