<?php
// api/user/dashboard.php
require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../../models/User.php';
require_once __DIR__ . '/../../models/Reward.php';
require_once __DIR__ . '/../../models/Product.php';
require_once __DIR__ . '/../../helpers/response.php';
require_once __DIR__ . '/../../middlewares/AuthMiddleware.php';

header('Content-Type: application/json');

AuthMiddleware::handle();

$userId = $_SESSION['user_id'];
$userModel = new User();
$rewardModel = new Reward();
$productModel = new Product();

$user = $userModel->findById($userId);
$userRewards = $rewardModel->getUserRewards($userId);
$topProducts = $productModel->getTopSustainable(5);
$stats = [
    'total_points' => $user['points'],
    'rewards_redeemed' => count($userRewards),
    'member_since' => date('F Y', strtotime($user['created_at']))
];

jsonResponse([
    'success' => true,
    'user' => $user,
    'stats' => $stats,
    'recent_rewards' => $userRewards,
    'recommended_products' => $topProducts
]);