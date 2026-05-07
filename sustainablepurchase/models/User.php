<?php
// models/User.php
require_once __DIR__ . '/../config/database.php';

class User {
    private $conn;
    private $table = "users";
    
    public $id;
    public $username;
    public $email;
    public $password;
    public $full_name;
    public $points;
    public $created_at;
    
    public function __construct() {
        $database = new Database();
        $this->conn = $database->getConnection();
    }
    
    public function create() {
        $query = "INSERT INTO " . $this->table . " 
                  (username, email, password, full_name) 
                  VALUES (:username, :email, :password, :full_name)";
        
        $stmt = $this->conn->prepare($query);
        
        $this->username = htmlspecialchars(strip_tags($this->username));
        $this->email = htmlspecialchars(strip_tags($this->email));
        $this->full_name = htmlspecialchars(strip_tags($this->full_name));
        $this->password = password_hash($this->password, PASSWORD_BCRYPT);
        
        $stmt->bindParam(":username", $this->username);
        $stmt->bindParam(":email", $this->email);
        $stmt->bindParam(":password", $this->password);
        $stmt->bindParam(":full_name", $this->full_name);
        
        if($stmt->execute()) {
            return true;
        }
        return false;
    }
    
    public function findByEmail($email) {
        $query = "SELECT * FROM " . $this->table . " WHERE email = :email LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":email", $email);
        $stmt->execute();
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
    
    public function findById($id) {
        $query = "SELECT * FROM " . $this->table . " WHERE id = :id LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":id", $id);
        $stmt->execute();
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
    
    public function updatePoints($userId, $points) {
        $query = "UPDATE " . $this->table . " SET points = points + :points WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":points", $points);
        $stmt->bindParam(":id", $userId);
        return $stmt->execute();
    }
    
    public function redeemPoints($userId, $pointsToRedeem) {
        $query = "UPDATE " . $this->table . " SET points = points - :points WHERE id = :id AND points >= :points";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(":points", $pointsToRedeem);
        $stmt->bindParam(":id", $userId);
        return $stmt->execute();
    }
}
?>