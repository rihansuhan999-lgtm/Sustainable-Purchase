<?php
// helpers/response.php

function jsonResponse($data, $statusCode = 200) {
    http_response_code($statusCode);
    header('Content-Type: application/json');
    echo json_encode($data);
    exit();
}

function redirect($url, $withFlash = null) {
    if($withFlash) {
        Session::setFlash($withFlash['type'], $withFlash['message']);
    }
    header("Location: " . BASE_URL . $url);
    exit();
}

function view($viewName, $data = []) {
    extract($data);
    $viewPath = __DIR__ . '/../views/' . $viewName . '.php';
    if(file_exists($viewPath)) {
        include $viewPath;
    } else {
        die("View not found: " . $viewName);
    }
}

function back() {
    $referer = $_SERVER['HTTP_REFERER'] ?? BASE_URL;
    header("Location: " . $referer);
    exit();
}

function abort($code = 404, $message = 'Not Found') {
    http_response_code($code);
    include __DIR__ . "/../views/errors/{$code}.php";
    exit();
}