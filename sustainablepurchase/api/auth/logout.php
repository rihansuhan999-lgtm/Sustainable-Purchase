<?php
// api/auth/logout.php
require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../../services/AuthService.php';
require_once __DIR__ . '/../../helpers/response.php';

header('Content-Type: application/json');

if($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['error' => 'Method not allowed'], 405);
}

$authService = new AuthService();
$authService->logout();

jsonResponse(['success' => true, 'message' => 'Logged out successfully']);