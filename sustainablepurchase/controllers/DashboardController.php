<?php
// controllers/DashboardController.php

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../models/User.php';
require_once __DIR__ . '/../models/Reward.php';
require_once __DIR__ . '/../models/Product.php';
require_once __DIR__ . '/../config/session.php';

class DashboardController {
    private $userModel;
    private $rewardModel;
    private $productModel;
    
    public function __construct() {
        $this->userModel = new User();
        $this->rewardModel = new Reward();
        $this->productModel = new Product();
    }
    
    public function index() {
        if(!Session::has('user_id')) {
            header("Location: " . BASE_URL . "/login.php");
            exit();
        }
        
        $userId = Session::get('user_id');
        $user = $this->userModel->findById($userId);
        $userRewards = $this->rewardModel->getUserRewards($userId);
        $topProducts = $this->productModel->getTopSustainable(3);
        
        return [
            'user' => $user,
            'rewards' => $userRewards,
            'topProducts' => $topProducts
        ];
    }
}
?>