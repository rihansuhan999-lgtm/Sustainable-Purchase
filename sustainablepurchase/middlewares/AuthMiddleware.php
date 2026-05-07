<?php
// middlewares/AuthMiddleware.php
require_once __DIR__ . '/../config/session.php';

class AuthMiddleware {
    
    public static function handle() {
        if(!Session::has('user_id')) {
            Session::setFlash('error', 'Please login to access this page');
            header("Location: " . BASE_URL . "/login.php");
            exit();
        }
        return true;
    }
    
    public static function requireGuest() {
        if(Session::has('user_id')) {
            header("Location: " . BASE_URL . "/dashboard.php");
            exit();
        }
        return true;
    }
    
    public static function requireAdmin() {
        self::handle();
        
        if(!Session::has('is_admin') || Session::get('is_admin') !== true) {
            Session::setFlash('error', 'Access denied. Admin privileges required.');
            header("Location: " . BASE_URL . "/dashboard.php");
            exit();
        }
        return true;
    }
}