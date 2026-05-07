<?php
// index.php
require_once __DIR__ . '/controllers/ProductController.php';

$productController = new ProductController();
$topProducts = $productController->getTopProducts();
$page_css = 'home.css';
include __DIR__ . '/includes/header.php';
include __DIR__ . '/includes/navbar.php';
?>

<main>
    <section style="background: linear-gradient(135deg, var(--primary-color), var(--primary-dark)); color: white; padding: 80px 0; text-align: center;">
        <div class="container">
            <h1 style="font-size: 3rem; margin-bottom: 1rem;">Find Sustainable Products</h1>
            <p style="font-size: 1.2rem; margin-bottom: 2rem;">Compare eco-friendly products and make a difference for our planet</p>
            <a href="<?php echo BASE_URL; ?>/products.php" class="btn btn-secondary" style="font-size: 1.1rem;">Explore Products →</a>
        </div>
    </section>
    
    <div class="container">
        <h2 style="text-align: center; margin: 50px 0 30px;">Top Sustainable Products</h2>
        <div class="grid">
            <?php foreach($topProducts as $product): ?>
                <div class="card">
                    <img src="<?php echo BASE_URL . ($product['image_url'] ?? '/assets/images/placeholder.jpg'); ?>" 
                         alt="<?php echo htmlspecialchars($product['name']); ?>" 
                         class="product-image">
                    <div class="card-body">
                        <h3><?php echo htmlspecialchars($product['name']); ?></h3>
                        <p><?php echo htmlspecialchars(substr($product['description'], 0, 100)) . '...'; ?></p>
                        <div class="sustainability-score">🌿 Score: <?php echo $product['sustainability_score']; ?>/100</div>
                        <div class="product-price">$<?php echo number_format($product['price'], 2); ?></div>
                        <a href="<?php echo BASE_URL; ?>/product-detail.php?id=<?php echo $product['id']; ?>" class="btn btn-primary">View Details</a>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</main>

<?php include __DIR__ . '/includes/footer.php'; ?>