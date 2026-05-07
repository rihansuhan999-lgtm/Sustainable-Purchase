<?php
// views/home.php
// This is the main homepage view
?>

<main>
    <!-- Hero Section -->
    <section class="hero">
        <div class="container">
            <h1>Find Sustainable Products</h1>
            <p>Make eco-friendly choices that benefit both you and the planet</p>
            <div class="hero-buttons">
                <a href="<?php echo BASE_URL; ?>/products.php" class="btn btn-primary btn-large">Explore Products</a>
                <a href="<?php echo BASE_URL; ?>/learn.php" class="btn btn-secondary btn-large">Learn More</a>
            </div>
        </div>
    </section>

    <!-- Features Section -->
    <section class="features">
        <div class="container">
            <h2 class="section-title">Why Choose SustainableFinder?</h2>
            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon">🌿</div>
                    <h3>Eco-Friendly Products</h3>
                    <p>Curated selection of sustainable products from trusted brands</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">📊</div>
                    <h3>Compare Impact</h3>
                    <p>Side-by-side comparison of environmental impact metrics</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">🎁</div>
                    <h3>Earn Rewards</h3>
                    <p>Get points for sustainable actions and redeem exciting rewards</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">📚</div>
                    <h3>Educational Content</h3>
                    <p>Learn about sustainability and make informed decisions</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Top Products Section -->
    <section class="top-products">
        <div class="container">
            <h2 class="section-title">Top Sustainable Products</h2>
            <div class="products-grid">
                <?php if(isset($topProducts) && !empty($topProducts)): ?>
                    <?php foreach($topProducts as $product): ?>
                        <div class="product-card">
                            <div class="product-image">
                                <img src="<?php echo BASE_URL . ($product['image_url'] ?? '/assets/images/placeholder.jpg'); ?>" 
                                     alt="<?php echo htmlspecialchars($product['name']); ?>">
                            </div>
                            <div class="product-info">
                                <h3><?php echo htmlspecialchars($product['name']); ?></h3>
                                <div class="product-category"><?php echo htmlspecialchars($product['category']); ?></div>
                                <div class="sustainability-score">
                                    <span class="score-label">Sustainability Score:</span>
                                    <span class="score-value"><?php echo $product['sustainability_score']; ?>/100</span>
                                </div>
                                <div class="product-price">$<?php echo number_format($product['price'], 2); ?></div>
                                <div class="product-actions">
                                    <a href="<?php echo BASE_URL; ?>/product-detail.php?id=<?php echo $product['id']; ?>" class="btn btn-primary btn-sm">View Details</a>
                                    <a href="<?php echo BASE_URL; ?>/compare.php?ids=<?php echo $product['id']; ?>" class="btn btn-secondary btn-sm">Compare</a>
                                </div>
                            </div>
                        </div>
                    <?php endforeach; ?>
                <?php else: ?>
                    <p>No products available at the moment.</p>
                <?php endif; ?>
            </div>
            <div class="view-all">
                <a href="<?php echo BASE_URL; ?>/products.php" class="btn btn-secondary">View All Products →</a>
            </div>
        </div>
    </section>

    <!-- Stats Section -->
    <section class="stats-section">
        <div class="container">
            <div class="stats-grid">
                <div class="stat-item">
                    <div class="stat-number">10,000+</div>
                    <div class="stat-label">Products Compared</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number">5,000+</div>
                    <div class="stat-label">Happy Users</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number">100+</div>
                    <div class="stat-label">Eco Brands</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number">50,000+</div>
                    <div class="stat-label">Carbon Saved (kg)</div>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
        <div class="container">
            <h2>Ready to Make a Difference?</h2>
            <p>Join our community of conscious consumers today</p>
            <?php if(!isset($_SESSION['user_id'])): ?>
                <div class="cta-buttons">
                    <a href="<?php echo BASE_URL; ?>/register.php" class="btn btn-primary btn-large">Sign Up Free</a>
                    <a href="<?php echo BASE_URL; ?>/login.php" class="btn btn-secondary btn-large">Login</a>
                </div>
            <?php else: ?>
                <a href="<?php echo BASE_URL; ?>/dashboard.php" class="btn btn-primary btn-large">Go to Dashboard</a>
            <?php endif; ?>
        </div>
    </section>

    <!-- Latest Articles Section -->
    <section class="latest-articles">
        <div class="container">
            <h2 class="section-title">Latest from Our Blog</h2>
            <div class="articles-grid">
                <div class="article-card">
                    <div class="article-image">
                        <img src="<?php echo BASE_URL; ?>/assets/images/article1.jpg" alt="How to Reduce Carbon Footprint">
                    </div>
                    <div class="article-content">
                        <h3>10 Ways to Reduce Your Carbon Footprint</h3>
                        <p>Simple changes that make a big impact on the environment</p>
                        <a href="<?php echo BASE_URL; ?>/learn.php" class="read-more">Read More →</a>
                    </div>
                </div>
                <div class="article-card">
                    <div class="article-image">
                        <img src="<?php echo BASE_URL; ?>/assets/images/article2.jpg" alt="Sustainable Shopping Guide">
                    </div>
                    <div class="article-content">
                        <h3>The Ultimate Guide to Sustainable Shopping</h3>
                        <p>How to identify truly eco-friendly products</p>
                        <a href="<?php echo BASE_URL; ?>/learn.php" class="read-more">Read More →</a>
                    </div>
                </div>
                <div class="article-card">
                    <div class="article-image">
                        <img src="<?php echo BASE_URL; ?>/assets/images/article3.jpg" alt="Zero Waste Living">
                    </div>
                    <div class="article-content">
                        <h3>Zero Waste Living: A Beginner's Guide</h3>
                        <p>Start your journey towards zero waste lifestyle</p>
                        <a href="<?php echo BASE_URL; ?>/learn.php" class="read-more">Read More →</a>
                    </div>
                </div>
            </div>
        </div>
    </section>
</main>

<!-- Home Page Specific Styles -->
<style>
.hero {
    background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
    color: white;
    padding: 80px 0;
    text-align: center;
}

.hero h1 {
    font-size: 3rem;
    margin-bottom: 20px;
}

.hero p {
    font-size: 1.2rem;
    margin-bottom: 30px;
}

.hero-buttons {
    display: flex;
    gap: 20px;
    justify-content: center;
    flex-wrap: wrap;
}

.btn-large {
    padding: 15px 30px;
    font-size: 1.1rem;
}

.features {
    padding: 60px 0;
    background: var(--bg-secondary);
}

.section-title {
    text-align: center;
    font-size: 2rem;
    margin-bottom: 40px;
    color: var(--text-primary);
}

.features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 30px;
}

.feature-card {
    text-align: center;
    padding: 30px;
    background: var(--bg-primary);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow);
    transition: transform 0.3s;
}

.feature-card:hover {
    transform: translateY(-5px);
}

.feature-icon {
    font-size: 48px;
    margin-bottom: 20px;
}

.feature-card h3 {
    margin-bottom: 15px;
    color: var(--text-primary);
}

.top-products {
    padding: 60px 0;
}

.products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 30px;
    margin-bottom: 40px;
}

.product-card {
    background: var(--bg-primary);
    border-radius: var(--radius-lg);
    overflow: hidden;
    box-shadow: var(--shadow);
    transition: transform 0.3s;
}

.product-card:hover {
    transform: translateY(-5px);
}

.product-image {
    width: 100%;
    height: 200px;
    overflow: hidden;
}

.product-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.product-info {
    padding: 20px;
}

.product-info h3 {
    margin-bottom: 10px;
    font-size: 1.2rem;
}

.product-category {
    color: var(--text-secondary);
    font-size: 0.9rem;
    margin-bottom: 10px;
}

.sustainability-score {
    display: flex;
    justify-content: space-between;
    margin: 10px 0;
    padding: 8px;
    background: var(--bg-secondary);
    border-radius: var(--radius-md);
}

.score-value {
    font-weight: bold;
    color: var(--primary-color);
}

.product-price {
    font-size: 1.3rem;
    font-weight: bold;
    color: var(--primary-color);
    margin: 10px 0;
}

.product-actions {
    display: flex;
    gap: 10px;
    margin-top: 15px;
}

.btn-sm {
    padding: 8px 15px;
    font-size: 0.9rem;
}

.view-all {
    text-align: center;
}

.stats-section {
    background: linear-gradient(135deg, var(--secondary-color), var(--primary-color));
    color: white;
    padding: 60px 0;
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 30px;
    text-align: center;
}

.stat-number {
    font-size: 2.5rem;
    font-weight: bold;
    margin-bottom: 10px;
}

.stat-label {
    font-size: 1rem;
    opacity: 0.9;
}

.cta-section {
    background: var(--dark-color);
    color: white;
    padding: 60px 0;
    text-align: center;
}

.cta-section h2 {
    font-size: 2rem;
    margin-bottom: 20px;
}

.cta-section p {
    margin-bottom: 30px;
}

.cta-buttons {
    display: flex;
    gap: 20px;
    justify-content: center;
    flex-wrap: wrap;
}

.latest-articles {
    padding: 60px 0;
    background: var(--bg-secondary);
}

.articles-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 30px;
}

.article-card {
    background: var(--bg-primary);
    border-radius: var(--radius-lg);
    overflow: hidden;
    box-shadow: var(--shadow);
}

.article-image {
    width: 100%;
    height: 200px;
    overflow: hidden;
}

.article-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.article-content {
    padding: 20px;
}

.article-content h3 {
    margin-bottom: 10px;
}

.article-content p {
    margin-bottom: 15px;
    color: var(--text-secondary);
}

.read-more {
    color: var(--primary-color);
    text-decoration: none;
    font-weight: 500;
}

.read-more:hover {
    text-decoration: underline;
}

@media (max-width: 768px) {
    .hero h1 {
        font-size: 2rem;
    }
    
    .section-title {
        font-size: 1.5rem;
    }
    
    .features-grid,
    .products-grid,
    .articles-grid {
        gap: 20px;
    }
}
</style>