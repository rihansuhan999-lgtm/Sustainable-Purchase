<?php
// services/RewardService.php
require_once __DIR__ . '/../models/Reward.php';
require_once __DIR__ . '/../models/User.php';

class RewardService {
    private $rewardModel;
    private $userModel;
    
    public function __construct() {
        $this->rewardModel = new Reward();
        $this->userModel = new User();
    }
    
    public function getAllRewards() {
        return $this->rewardModel->getAll();
    }
    
    public function redeemReward($userId, $rewardId) {
        $reward = $this->rewardModel->getById($rewardId);
        if(!$reward) {
            return ['success' => false, 'message' => 'Reward not found'];
        }
        
        $user = $this->userModel->findById($userId);
        if($user['points'] < $reward['points_required']) {
            return ['success' => false, 'message' => 'Insufficient points'];
        }
        
        if($this->rewardModel->redeem($userId, $rewardId)) {
            return ['success' => true, 'message' => 'Reward redeemed successfully'];
        }
        
        return ['success' => false, 'message' => 'Failed to redeem reward'];
    }
    
    public function getUserRewards($userId) {
        return $this->rewardModel->getUserRewards($userId);
    }
    
    public function addPoints($userId, $points, $reason) {
        $result = $this->userModel->updatePoints($userId, $points);
        
        if($result) {
            // Log points earning (could store in a separate table)
            $this->logPointsEarning($userId, $points, $reason);
        }
        
        return $result;
    }
    
    private function logPointsEarning($userId, $points, $reason) {
        // This would typically insert into a points_history table
        // For now, we'll just return true
        return true;
    }
    
    public function getPointsHistory($userId) {
        // This would fetch from points_history table
        // Returning empty array for now
        return [];
    }
}