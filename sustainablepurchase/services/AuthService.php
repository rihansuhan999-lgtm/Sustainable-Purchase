<?php
// services/AuthService.php
require_once __DIR__ . '/../models/User.php';
require_once __DIR__ . '/../config/session.php';

class AuthService {
    private $userModel;
    
    public function __construct() {
        $this->userModel = new User();
    }
    
    public function authenticate($email, $password) {
        $user = $this->userModel->findByEmail($email);
        
        if($user && password_verify($password, $user['password'])) {
            Session::set('user_id', $user['id']);
            Session::set('username', $user['username']);
            Session::set('full_name', $user['full_name']);
            Session::set('user_email', $user['email']);
            return true;
        }
        
        return false;
    }
    
    public function register($data) {
        $this->userModel->username = $data['username'];
        $this->userModel->email = $data['email'];
        $this->userModel->password = $data['password'];
        $this->userModel->full_name = $data['full_name'];
        
        return $this->userModel->create();
    }
    
    public function logout() {
        Session::destroy();
        return true;
    }
    
    public function isAuthenticated() {
        return Session::has('user_id');
    }
    
    public function getCurrentUser() {
        if($this->isAuthenticated()) {
            return $this->userModel->findById(Session::get('user_id'));
        }
        return null;
    }
}