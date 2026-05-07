<?php
// controllers/RewardController.php
require_once __DIR__ . '/../models/Reward.php';
require_once __DIR__ . '/../models/User.php';
require_once __DIR__ . '/../config/session.php';

class RewardController {
    private $rewardModel;
    private $userModel;
    
    public function __construct() {
        $this->rewardModel = new Reward();
        $this->userModel = new User();
    }
    
    public function index() {
        return $this->rewardModel->getAll();
    }
    
    public function redeem($rewardId) {
        if(!Session::has('user_id')) {
            Session::setFlash('error', 'Please login to redeem rewards');
            header("Location: " . BASE_URL . "/login.php");
            exit();
        }
        
        $userId = Session::get('user_id');
        
        if($this->rewardModel->redeem($userId, $rewardId)) {
            Session::setFlash('success', 'Reward redeemed successfully!');
        } else {
            Session::setFlash('error', 'Insufficient points or invalid reward');
        }
        
        header("Location: " . BASE_URL . "/rewards.php");
        exit();
    }
    
    public function getUserRewards() {
        if(Session::has('user_id')) {
            return $this->rewardModel->getUserRewards(Session::get('user_id'));
        }
        return [];
    }
}
?>