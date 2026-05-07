<?php
// controllers/CompareController.php
require_once __DIR__ . '/../models/Product.php';
require_once __DIR__ . '/../config/session.php';

class CompareController {
    private $productModel;
    
    public function __construct() {
        $this->productModel = new Product();
    }
    
    public function compare() {
        $productIds = $_GET['ids'] ?? '';
        $ids = explode(',', $productIds);
        $products = [];
        
        foreach($ids as $id) {
            if($id && is_numeric($id)) {
                $product = $this->productModel->getById($id);
                if($product) {
                    $products[] = $product;
                }
            }
        }
        
        return $products;
    }
    
    public function saveComparison($productIds) {
        if(Session::has('user_id')) {
            require_once __DIR__ . '/../models/Compare.php';
            $compareModel = new Compare();
            return $compareModel->saveComparison(Session::get('user_id'), $productIds);
        }
        return false;
    }
}
?>