<?php
// models/Compare.php
require_once __DIR__ . '/../config/database.php';

class Compare {
    private $conn;
    private $table = "compare_history";
    
    public function __construct() {
        $database = new Database();
        $this->conn = $database->getConnection();
    }
    
    public function saveComparison($userId, $productIds) {
        $productIdsStr = implode(',', $productIds);
        $query = "INSERT INTO " . $this->table . " (user_id, product_ids) 
                  VALUES (:user_id, :product_ids)";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":user_id", $userId);
        $stmt->bindParam(":product_ids", $productIdsStr);
        return $stmt->execute();
    }
    
    public function getHistory($userId, $limit = 10) {
        $query = "SELECT * FROM " . $this->table . " 
                  WHERE user_id = :user_id 
                  ORDER BY compared_at DESC 
                  LIMIT :limit";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":user_id", $userId);
        $stmt->bindParam(":limit", $limit, PDO::PARAM_INT);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}
?>