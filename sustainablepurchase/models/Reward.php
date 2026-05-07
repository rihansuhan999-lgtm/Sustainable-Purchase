<?php
// models/Reward.php
require_once __DIR__ . '/../config/database.php';

class Reward {
    private $conn;
    private $table = "rewards";
    
    public function __construct() {
        $database = new Database();
        $this->conn = $database->getConnection();
    }
    
    public function getAll() {
        $query = "SELECT * FROM " . $this->table . " WHERE is_available = 1";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    
    public function getById($id) {
        $query = "SELECT * FROM " . $this->table . " WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":id", $id);
        $stmt->execute();
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
    
    public function redeem($userId, $rewardId) {
        $reward = $this->getById($rewardId);
        if(!$reward) return false;
        
        $userModel = new User();
        $user = $userModel->findById($userId);
        
        if($user['points'] >= $reward['points_required']) {
            $this->conn->beginTransaction();
            
            try {
                $userModel->redeemPoints($userId, $reward['points_required']);
                
                $query = "INSERT INTO user_rewards (user_id, reward_id, points_spent) 
                          VALUES (:user_id, :reward_id, :points)";
                $stmt = $this->conn->prepare($query);
                $stmt->bindParam(":user_id", $userId);
                $stmt->bindParam(":reward_id", $rewardId);
                $stmt->bindParam(":points", $reward['points_required']);
                $stmt->execute();
                
                $this->conn->commit();
                return true;
            } catch(Exception $e) {
                $this->conn->rollBack();
                return false;
            }
        }
        return false;
    }
    
    public function getUserRewards($userId) {
        $query = "SELECT r.*, ur.redeemed_at, ur.points_spent 
                  FROM user_rewards ur 
                  JOIN rewards r ON ur.reward_id = r.id 
                  WHERE ur.user_id = :user_id 
                  ORDER BY ur.redeemed_at DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":user_id", $userId);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}
?>