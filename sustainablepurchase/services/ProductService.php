<?php
// services/ProductService.php
require_once __DIR__ . '/../models/Product.php';

class ProductService {
    private $productModel;
    
    public function __construct() {
        $this->productModel = new Product();
    }
    
    public function getAllProducts($category = null, $sort = null) {
        $products = $this->productModel->getAll($category);
        
        if($sort) {
            switch($sort) {
                case 'price_asc':
                    usort($products, function($a, $b) {
                        return $a['price'] <=> $b['price'];
                    });
                    break;
                case 'price_desc':
                    usort($products, function($a, $b) {
                        return $b['price'] <=> $a['price'];
                    });
                    break;
                case 'score_desc':
                    usort($products, function($a, $b) {
                        return $b['sustainability_score'] <=> $a['sustainability_score'];
                    });
                    break;
            }
        }
        
        return $products;
    }
    
    public function getProductById($id) {
        return $this->productModel->getById($id);
    }
    
    public function getRelatedProducts($productId, $category, $limit = 4) {
        $allProducts = $this->productModel->getAll($category);
        $related = [];
        
        foreach($allProducts as $product) {
            if($product['id'] != $productId && count($related) < $limit) {
                $related[] = $product;
            }
        }
        
        return $related;
    }
    
    public function searchProducts($keyword) {
        $allProducts = $this->productModel->getAll();
        $results = [];
        
        foreach($allProducts as $product) {
            if(stripos($product['name'], $keyword) !== false || 
               stripos($product['description'], $keyword) !== false) {
                $results[] = $product;
            }
        }
        
        return $results;
    }
    
    public function getSustainabilityStats() {
        $products = $this->productModel->getAll();
        $totalScore = 0;
        $totalCarbon = 0;
        $totalWater = 0;
        
        foreach($products as $product) {
            $totalScore += $product['sustainability_score'];
            $totalCarbon += $product['carbon_footprint'];
            $totalWater += $product['water_usage'];
        }
        
        $count = count($products);
        
        return [
            'avg_score' => $count > 0 ? round($totalScore / $count) : 0,
            'total_carbon' => $totalCarbon,
            'total_water' => $totalWater,
            'total_products' => $count
        ];
    }
}