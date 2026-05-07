<?php
// controllers/UserController.php
require_once __DIR__ . '/../models/User.php';
require_once __DIR__ . '/../config/session.php';

class UserController {
    private $userModel;
    
    public function __construct() {
        $this->userModel = new User();
    }
    
    public function profile() {
        if(!Session::has('user_id')) {
            header("Location: " . BASE_URL . "/login.php");
            exit();
        }
        
        $userId = Session::get('user_id');
        $user = $this->userModel->findById($userId);
        
        if($_SERVER['REQUEST_METHOD'] == 'POST') {
            $this->updateProfile($userId);
        }
        
        $page_css = 'profile.css';
        include __DIR__ . '/../includes/header.php';
        include __DIR__ . '/../includes/navbar.php';
        include __DIR__ . '/../views/profile.php';
        include __DIR__ . '/../includes/footer.php';
    }
    
    private function updateProfile($userId) {
        $full_name = $_POST['full_name'] ?? '';
        $email = $_POST['email'] ?? '';
        
        $query = "UPDATE users SET full_name = :full_name, email = :email WHERE id = :id";
        $db = new Database();
        $conn = $db->getConnection();
        $stmt = $conn->prepare($query);
        $stmt->bindParam(":full_name", $full_name);
        $stmt->bindParam(":email", $email);
        $stmt->bindParam(":id", $userId);
        
        if($stmt->execute()) {
            Session::setFlash('success', 'Profile updated successfully!');
            Session::set('full_name', $full_name);
        } else {
            Session::setFlash('error', 'Failed to update profile');
        }
        
        header("Location: " . BASE_URL . "/profile.php");
        exit();
    }
    
    public function changePassword() {
        if(!Session::has('user_id')) {
            header("Location: " . BASE_URL . "/login.php");
            exit();
        }
        
        if($_SERVER['REQUEST_METHOD'] == 'POST') {
            $userId = Session::get('user_id');
            $currentPassword = $_POST['current_password'] ?? '';
            $newPassword = $_POST['new_password'] ?? '';
            
            $user = $this->userModel->findById($userId);
            
            if(password_verify($currentPassword, $user['password'])) {
                $newHashedPassword = password_hash($newPassword, PASSWORD_BCRYPT);
                $query = "UPDATE users SET password = :password WHERE id = :id";
                $db = new Database();
                $conn = $db->getConnection();
                $stmt = $conn->prepare($query);
                $stmt->bindParam(":password", $newHashedPassword);
                $stmt->bindParam(":id", $userId);
                
                if($stmt->execute()) {
                    Session::setFlash('success', 'Password changed successfully!');
                } else {
                    Session::setFlash('error', 'Failed to change password');
                }
            } else {
                Session::setFlash('error', 'Current password is incorrect');
            }
            
            header("Location: " . BASE_URL . "/profile.php");
            exit();
        }
    }
}