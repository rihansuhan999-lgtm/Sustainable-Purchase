<?php
// api/auth/login.php
require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../../services/AuthService.php';
require_once __DIR__ . '/../../helpers/response.php';

header('Content-Type: application/json');

if($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Method not allowed'], 405);
}

$data = json_decode(file_get_contents('php://input'), true);
$email = $data['email'] ?? '';
$password = $data['password'] ?? '';

if(empty($email) || empty($password)) {
    jsonResponse(['error' => 'Email and password are required'], 400);
}

$authService = new AuthService();
if($authService->authenticate($email, $password)) {
    jsonResponse([
        'success' => true,
        'message' => 'Login successful',
        'user' => $authService->getCurrentUser()
    ]);
} else {
    jsonResponse(['error' => 'Invalid credentials'], 401);
}