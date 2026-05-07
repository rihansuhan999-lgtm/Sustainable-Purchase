<?php
// models/Product.php
require_once __DIR__ . '/../config/database.php';

class Product {
    private $conn;
    private $table = "products";
    
    public function __construct() {
        $database = new Database();
        $this->conn = $database->getConnection();
    }
    
    public function getAll($category = null) {
        $query = "SELECT * FROM " . $this->table;
        if($category) {
            $query .= " WHERE category = :category";
        }
        $query .= " ORDER BY sustainability_score DESC";
        
        $stmt = $this->conn->prepare($query);
        if($category) {
            $stmt->bindParam(":category", $category);
        }
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    
    public function getById($id) {
        $query = "SELECT * FROM " . $this->table . " WHERE id = :id LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":id", $id);
        $stmt->execute();
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
    
    public function getCategories() {
        $query = "SELECT DISTINCT category FROM " . $this->table;
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_COLUMN);
    }
    
    public function getTopSustainable($limit = 4) {
        $query = "SELECT * FROM " . $this->table . " 
                  ORDER BY sustainability_score DESC 
                  LIMIT :limit";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":limit", $limit, PDO::PARAM_INT);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}
?>