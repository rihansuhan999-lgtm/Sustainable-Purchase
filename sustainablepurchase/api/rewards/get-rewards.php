<?php
// api/rewards/get-rewards.php
require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../../services/RewardService.php';
require_once __DIR__ . '/../../helpers/response.php';

header('Content-Type: application/json');

$rewardService = new RewardService();
$rewards = $rewardService->getAllRewards();

jsonResponse([
    'success' => true,
    'data' => $rewards,
    'total' => count($rewards)
]);