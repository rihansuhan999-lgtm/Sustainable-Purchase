<?php
// middlewares/GuestMiddleware.php
require_once __DIR__ . '/../config/session.php';

class GuestMiddleware {
    
    public static function handle() {
        if(Session::has('user_id')) {
            header("Location: " . BASE_URL . "/dashboard.php");
            exit();
        }
        return true;
    }
}