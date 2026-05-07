<?php
// product-detail.php
require_once __DIR__ . '/controllers/ProductController.php';

$productId = $_GET['id'] ?? 0;
$productController = new ProductController();
$product = $productController->show($productId);

if(!$product) {
    header("Location: " . BASE_URL . "/products.php");
    exit();
}

$page_css = 'product-detail.css';
include __DIR__ . '/includes/header.php';
include __DIR__ . '/includes/navbar.php';
?>

<main class="container" style="margin: 40px auto;">
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px;">
        <div>
            <img src="<?php echo BASE_URL . ($product['image_url'] ?? '/assets/images/placeholder.jpg'); ?>" 
                 alt="<?php echo htmlspecialchars($product['name']); ?>" 
                 style="width: 100%; border-radius: var(--border-radius);">
        </div>
        
        <div>
            <h1 style="margin-bottom: 20px;"><?php echo htmlspecialchars($product['name']); ?></h1>
            <div class="sustainability-score" style="display: inline-block; margin-bottom: 20px;">
                🌿 Sustainability Score: <?php echo $product['sustainability_score']; ?>/100
            </div>
            
            <div style="margin: 20px 0;">
                <h3>Product Details</h3>
                <ul style="list-style: none; margin-top: 10px;">
                    <li>🏷️ Category: <?php echo htmlspecialchars($product['category']); ?></li>
                    <li>🌍 Carbon Footprint: <?php echo $product['carbon_footprint']; ?> kg CO₂</li>
                    <li>💧 Water Usage: <?php echo number_format($product['water_usage']); ?> liters</li>
                    <li>✅ Certification: <?php echo htmlspecialchars($product['eco_certification']); ?></li>
                    <li>💰 Price: $<?php echo number_format($product['price'], 2); ?></li>
                </ul>
            </div>
            
            <div style="margin: 20px 0;">
                <h3>Description</h3>
                <p><?php echo nl2br(htmlspecialchars($product['description'])); ?></p>
            </div>
            
            <div class="product-actions" style="margin-top: 30px;">
                <a href="<?php echo BASE_URL; ?>/compare.php?ids=<?php echo $product['id']; ?>" class="btn btn-secondary">Compare this product</a>
                <a href="javascript:history.back()" class="btn">← Back</a>
            </div>
        </div>
    </div>
</main>

<?php include __DIR__ . '/includes/footer.php'; ?>