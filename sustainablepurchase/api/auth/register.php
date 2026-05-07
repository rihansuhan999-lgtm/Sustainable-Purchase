<?php
// api/auth/register.php
require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../../services/AuthService.php';
require_once __DIR__ . '/../../helpers/response.php';
require_once __DIR__ . '/../../helpers/validator.php';

header('Content-Type: application/json');

if($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Method not allowed'], 405);
}

$data = json_decode(file_get_contents('php://input'), true);

$rules = [
    'username' => 'required|min:3|max:50',
    'email' => 'required|email',
    'password' => 'required|min:6',
    'full_name' => 'required|min:2|max:100'
];

$errors = Validator::validate($data, $rules);

if(!empty($errors)) {
    jsonResponse(['errors' => $errors], 400);
}

$authService = new AuthService();
if($authService->register($data)) {
    jsonResponse([
        'success' => true,
        'message' => 'Registration successful'
    ], 201);
} else {
    jsonResponse(['error' => 'Registration failed'], 500);
}