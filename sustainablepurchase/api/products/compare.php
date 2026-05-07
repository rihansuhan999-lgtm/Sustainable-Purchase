<?php
// api/products/compare.php
require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../../services/CompareService.php';
require_once __DIR__ . '/../../helpers/response.php';

header('Content-Type: application/json');

$ids = $_GET['ids'] ?? '';

if(empty($ids)) {
    jsonResponse(['error' => 'Product IDs are required'], 400);
}

$productIds = explode(',', $ids);
$compareService = new CompareService();
$products = $compareService->compareProducts($productIds);
$bestProduct = $compareService->getBestProduct($products);
$mostEco = $compareService->getMostEcoFriendly($products);

jsonResponse([
    'success' => true,
    'data' => $products,
    'best_overall' => $bestProduct,
    'most_eco_friendly' => $mostEco,
    'total_compared' => count($products)
]);