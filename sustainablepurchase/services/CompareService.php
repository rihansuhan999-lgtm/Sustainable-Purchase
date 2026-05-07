<?php
// services/CompareService.php
require_once __DIR__ . '/../models/Product.php';
require_once __DIR__ . '/../models/Compare.php';

class CompareService {
    private $productModel;
    private $compareModel;
    
    public function __construct() {
        $this->productModel = new Product();
        $this->compareModel = new Compare();
    }
    
    public function compareProducts($productIds) {
        $products = [];
        foreach($productIds as $id) {
            $product = $this->productModel->getById($id);
            if($product) {
                $products[] = $product;
            }
        }
        return $products;
    }
    
    public function getBestProduct($products) {
        if(empty($products)) return null;
        
        $best = $products[0];
        foreach($products as $product) {
            if($product['sustainability_score'] > $best['sustainability_score']) {
                $best = $product;
            }
        }
        return $best;
    }
    
    public function getMostEcoFriendly($products) {
        if(empty($products)) return null;
        
        $mostEco = $products[0];
        $lowestCarbon = $mostEco['carbon_footprint'];
        
        foreach($products as $product) {
            if($product['carbon_footprint'] < $lowestCarbon) {
                $lowestCarbon = $product['carbon_footprint'];
                $mostEco = $product;
            }
        }
        return $mostEco;
    }
    
    public function saveCompareHistory($userId, $productIds) {
        if($userId) {
            return $this->compareModel->saveComparison($userId, $productIds);
        }
        return false;
    }
    
    public function getCompareHistory($userId, $limit = 10) {
        if($userId) {
            return $this->compareModel->getHistory($userId, $limit);
        }
        return [];
    }
}