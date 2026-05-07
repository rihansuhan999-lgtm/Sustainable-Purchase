<?php
// api/products/get-products.php
require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../../services/ProductService.php';
require_once __DIR__ . '/../../helpers/response.php';

header('Content-Type: application/json');

$productService = new ProductService();
$category = $_GET['category'] ?? null;
$sort = $_GET['sort'] ?? null;

$products = $productService->getAllProducts($category, $sort);

jsonResponse([
    'success' => true,
    'data' => $products,
    'total' => count($products)
]);