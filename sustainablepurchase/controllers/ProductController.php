<?php
// controllers/ProductController.php
require_once __DIR__ . '/../models/Product.php';

class ProductController {
    private $productModel;
    
    public function __construct() {
        $this->productModel = new Product();
    }
    
    public function index() {
        $category = $_GET['category'] ?? null;
        $products = $this->productModel->getAll($category);
        $categories = $this->productModel->getCategories();
        
        return ['products' => $products, 'categories' => $categories];
    }
    
    public function show($id) {
        return $this->productModel->getById($id);
    }
    
    public function getTopProducts() {
        return $this->productModel->getTopSustainable();
    }
}
?>