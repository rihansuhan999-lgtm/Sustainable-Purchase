<?php
// products.php
require_once __DIR__ . '/controllers/ProductController.php';

$productController = new ProductController();
$data = $productController->index();
$products = $data['products'];
$categories = $data['categories'];
$currentCategory = $_GET['category'] ?? '';

$page_css = 'products.css';
include __DIR__ . '/includes/header.php';
include __DIR__ . '/includes/navbar.php';
?>

<main>
    <div class="products-header">
        <div class="container">
            <h1>Eco-Friendly Products</h1>
            <p>Discover sustainable alternatives for everyday items</p>
        </div>
    </div>
    
    <div class="container">
        <div class="filters">
            <div class="category-filter">
                <a href="?category=" class="category-btn <?php echo $currentCategory == '' ? 'active' : ''; ?>">All</a>
                <?php foreach($categories as $category): ?>
                    <a href="?category=<?php echo urlencode($category); ?>" 
                       class="category-btn <?php echo $currentCategory == $category ? 'active' : ''; ?>">
                        <?php echo htmlspecialchars($category); ?>
                    </a>
                <?php endforeach; ?>
            </div>
        </div>
        
        <div class="grid">
            <?php if(count($products) > 0): ?>
                <?php foreach($products as $product): ?>
                    <div class="card product-card">
                        <img src="<?php echo BASE_URL . ($product['image_url'] ?? '/assets/images/placeholder.jpg'); ?>" 
                             alt="<?php echo htmlspecialchars($product['name']); ?>" 
                             class="product-image">
                        <div class="card-body">
                            <h3 class="product-title"><?php echo htmlspecialchars($product['name']); ?></h3>
                            <div class="sustainability-score">🌿 Score: <?php echo $product['sustainability_score']; ?>/100</div>
                            <div>🌍 Carbon: <?php echo $product['carbon_footprint']; ?> kg CO₂</div>
                            <div>💧 Water: <?php echo number_format($product['water_usage']); ?> L</div>
                            <div class="product-price">$<?php echo number_format($product['price'], 2); ?></div>
                            <div class="product-actions">
                                <a href="<?php echo BASE_URL; ?>/product-detail.php?id=<?php echo $product['id']; ?>" class="btn btn-primary">View</a>
                                <a href="<?php echo BASE_URL; ?>/compare.php?ids=<?php echo $product['id']; ?>" class="btn btn-secondary">Compare</a>
                            </div>
                        </div>
                    </div>
                <?php endforeach; ?>
            <?php else: ?>
                <p>No products found in this category.</p>
            <?php endif; ?>
        </div>
    </div>
</main>

<?php include __DIR__ . '/includes/footer.php'; ?>