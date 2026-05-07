<?php
// api/products/get-product.php
require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../../services/ProductService.php';
require_once __DIR__ . '/../../helpers/response.php';

header('Content-Type: application/json');

$id = $_GET['id'] ?? null;

if(!$id) {
    jsonResponse(['error' => 'Product ID is required'], 400);
}

$productService = new ProductService();
$product = $productService->getProductById($id);

if($product) {
    jsonResponse(['success' => true, 'data' => $product]);
} else {
    jsonResponse(['error' => 'Product not found'], 404);
}