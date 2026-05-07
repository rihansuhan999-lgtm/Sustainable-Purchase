<?php
// controllers/AuthController.php
require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../models/User.php';
require_once __DIR__ . '/../config/session.php';

class AuthController {
    private $userModel;
    
    public function __construct() {
        $this->userModel = new User();
    }
    
    public function login() {
        if($_SERVER['REQUEST_METHOD'] == 'POST') {
            $email = $_POST['email'] ?? '';
            $password = $_POST['password'] ?? '';
            
            $user = $this->userModel->findByEmail($email);
            
            if($user && password_verify($password, $user['password'])) {
                Session::set('user_id', $user['id']);
                Session::set('username', $user['username']);
                Session::set('full_name', $user['full_name']);
                Session::setFlash('success', 'Login successful!');
                header("Location: " . BASE_URL . "/dashboard.php");
                exit();
            } else {
                Session::setFlash('error', 'Invalid email or password');
                header("Location: " . BASE_URL . "/login.php");
                exit();
            }
        }
    }
    
    public function register() {
        if($_SERVER['REQUEST_METHOD'] == 'POST') {
            $this->userModel->username = $_POST['username'] ?? '';
            $this->userModel->email = $_POST['email'] ?? '';
            $this->userModel->password = $_POST['password'] ?? '';
            $this->userModel->full_name = $_POST['full_name'] ?? '';
            
            if($this->userModel->create()) {
                Session::setFlash('success', 'Registration successful! Please login.');
                header("Location: " . BASE_URL . "/login.php");
                exit();
            } else {
                Session::setFlash('error', 'Registration failed. Please try again.');
                header("Location: " . BASE_URL . "/register.php");
                exit();
            }
        }
    }
    
    public function logout() {
        Session::destroy();
        header("Location: " . BASE_URL . "/index.php");
        exit();
    }
}
?>