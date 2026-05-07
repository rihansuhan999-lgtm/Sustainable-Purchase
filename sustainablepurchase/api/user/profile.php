<?php
// api/user/profile.php
require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../../models/User.php';
require_once __DIR__ . '/../../helpers/response.php';
require_once __DIR__ . '/../../middlewares/AuthMiddleware.php';

header('Content-Type: application/json');

AuthMiddleware::handle();

$userId = $_SESSION['user_id'];
$userModel = new User();
$user = $userModel->findById($userId);

if($_SERVER['REQUEST_METHOD'] === 'GET') {
    unset($user['password']);
    jsonResponse(['success' => true, 'data' => $user]);
} elseif($_SERVER['REQUEST_METHOD'] === 'PUT') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $query = "UPDATE users SET full_name = :full_name, email = :email WHERE id = :id";
    $db = new Database();
    $conn = $db->getConnection();
    $stmt = $conn->prepare($query);
    $stmt->bindParam(":full_name", $data['full_name']);
    $stmt->bindParam(":email", $data['email']);
    $stmt->bindParam(":id", $userId);
    
    if($stmt->execute()) {
        jsonResponse(['success' => true, 'message' => 'Profile updated']);
    } else {
        jsonResponse(['error' => 'Update failed'], 500);
    }
} else {
    jsonResponse(['error' => 'Method not allowed'], 405);
}