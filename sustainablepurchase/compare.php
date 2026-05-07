<?php
// compare.php
require_once __DIR__ . '/controllers/CompareController.php';

$compareController = new CompareController();
$products = $compareController->compare();

$page_css = 'compare.css';
include __DIR__ . '/includes/header.php';
include __DIR__ . '/includes/navbar.php';
?>

<main class="container" style="margin: 40px auto;">
    <h1 style="margin-bottom: 30px; text-align: center;">Compare Products</h1>
    
    <?php if(count($products) > 0): ?>
        <div style="overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse;">
                <thead>
                    <tr style="background: var(--primary-color); color: white;">
                        <th style="padding: 15px; text-align: left;">Feature</th>
                        <?php foreach($products as $product): ?>
                            <th style="padding: 15px; text-align: left;"><?php echo htmlspecialchars($product['name']); ?></th>
                        <?php endforeach; ?>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding: 15px; border-bottom: 1px solid var(--light-color);"><strong>Image</strong></td>
                        <?php foreach($products as $product): ?>
                            <td style="padding: 15px; border-bottom: 1px solid var(--light-color);">
                                <img src="<?php echo BASE_URL . ($product['image_url'] ?? '/assets/images/placeholder.jpg'); ?>" 
                                     alt="<?php echo htmlspecialchars($product['name']); ?>" 
                                     style="width: 100px; height: 100px; object-fit: cover;">
                            </td>
                        <?php endforeach; ?>
                    </tr>
                    <tr>
                        <td style="padding: 15px; border-bottom: 1px solid var(--light-color);"><strong>Category</strong></td>
                        <?php foreach($products as $product): ?>
                            <td style="padding: 15px; border-bottom: 1px solid var(--light-color);"><?php echo htmlspecialchars($product['category']); ?></td>
                        <?php endforeach; ?>
                    </tr>
                    <tr>
                        <td style="padding: 15px; border-bottom: 1px solid var(--light-color);"><strong>Sustainability Score</strong></td>
                        <?php foreach($products as $product): ?>
                            <td style="padding: 15px; border-bottom: 1px solid var(--light-color);">
                                <span style="background: var(--warning-color); padding: 5px 10px; border-radius: 20px;">
                                    <?php echo $product['sustainability_score']; ?>/100
                                </span>
                            </td>
                        <?php endforeach; ?>
                    </tr>
                    <tr>
                        <td style="padding: 15px; border-bottom: 1px solid var(--light-color);"><strong>Carbon Footprint</strong></td>
                        <?php foreach($products as $product): ?>
                            <td style="padding: 15px; border-bottom: 1px solid var(--light-color);"><?php echo $product['carbon_footprint']; ?> kg CO₂</td>
                        <?php endforeach; ?>
                    </tr>
                    <tr>
                        <td style="padding: 15px; border-bottom: 1px solid var(--light-color);"><strong>Water Usage</strong></td>
                        <?php foreach($products as $product): ?>
                            <td style="padding: 15px; border-bottom: 1px solid var(--light-color);"><?php echo number_format($product['water_usage']); ?> L</td>
                        <?php endforeach; ?>
                    </tr>
                    <tr>
                        <td style="padding: 15px; border-bottom: 1px solid var(--light-color);"><strong>Certification</strong></td>
                        <?php foreach($products as $product): ?>
                            <td style="padding: 15px; border-bottom: 1px solid var(--light-color);"><?php echo htmlspecialchars($product['eco_certification']); ?></td>
                        <?php endforeach; ?>
                    </tr>
                    <tr>
                        <td style="padding: 15px; border-bottom: 1px solid var(--light-color);"><strong>Price</strong></td>
                        <?php foreach($products as $product): ?>
                            <td style="padding: 15px; border-bottom: 1px solid var(--light-color);">
                                <strong style="color: var(--primary-color);">$<?php echo number_format($product['price'], 2); ?></strong>
                            </td>
                        <?php endforeach; ?>
                    </tr>
                    <tr>
                        <td style="padding: 15px;"><strong>Actions</strong></td>
                        <?php foreach($products as $product): ?>
                            <td style="padding: 15px;">
                                <a href="<?php echo BASE_URL; ?>/product-detail.php?id=<?php echo $product['id']; ?>" class="btn btn-primary" style="padding: 5px 10px; font-size: 0.9rem;">View Details</a>
                            </td>
                        <?php endforeach; ?>
                    </tr>
                </tbody>
            </table>
        </div>
    <?php else: ?>
        <p style="text-align: center;">No products selected for comparison. <a href="<?php echo BASE_URL; ?>/products.php">Browse products</a> and add them to compare.</p>
    <?php endif; ?>
    
    <div style="margin-top: 30px; text-align: center;">
        <a href="<?php echo BASE_URL; ?>/products.php" class="btn btn-secondary">Continue Shopping</a>
    </div>
</main>

<?php include __DIR__ . '/includes/footer.php'; ?>