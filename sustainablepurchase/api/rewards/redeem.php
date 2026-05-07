<?php
// api/rewards/redeem.php
require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../../services/RewardService.php';
require_once __DIR__ . '/../../helpers/response.php';
require_once __DIR__ . '/../../middlewares/AuthMiddleware.php';

header('Content-Type: application/json');

AuthMiddleware::handle();

if($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Method not allowed'], 405);
}

$data = json_decode(file_get_contents('php://input'), true);
$rewardId = $data['reward_id'] ?? null;
$userId = $_SESSION['user_id'];

if(!$rewardId) {
    jsonResponse(['error' => 'Reward ID is required'], 400);
}

$rewardService = new RewardService();
$result = $rewardService->redeemReward($userId, $rewardId);

if($result['success']) {
    jsonResponse(['success' => true, 'message' => $result['message']]);
} else {
    jsonResponse(['error' => $result['message']], 400);
}