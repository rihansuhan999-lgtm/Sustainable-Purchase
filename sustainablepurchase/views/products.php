<?php
// views/products.php
// This file displays the product listing page
?>

<main>
    <!-- Page Header -->
    <div class="page-header">
        <div class="container">
            <h1>Eco-Friendly Products</h1>
            <p>Discover sustainable alternatives for everyday items</p>
        </div>
    </div>

    <div class="container">
        <!-- Filters Sidebar & Products Grid -->
        <div class="products-layout">
            <!-- Sidebar Filters -->
            <aside class="filters-sidebar">
                <div class="filter-group">
                    <h3>Categories</h3>
                    <div class="category-list">
                        <a href="?category=all" class="category-link <?php echo (!isset($_GET['category']) || $_GET['category'] == 'all') ? 'active' : ''; ?>">
                            All Products
                        </a>
                        <?php foreach($categories as $category): ?>
                            <a href="?category=<?php echo urlencode($category); ?>" 
                               class="category-link <?php echo (isset($_GET['category']) && $_GET['category'] == $category) ? 'active' : ''; ?>">
                                <?php echo htmlspecialchars($category); ?>
                            </a>
                        <?php endforeach; ?>
                    </div>
                </div>

                <div class="filter-group">
                    <h3>Sustainability Score</h3>
                    <div class="score-filter">
                        <label class="score-option">
                            <input type="checkbox" value="80" class="score-checkbox"> 80+ (Excellent)
                        </label>
                        <label class="score-option">
                            <input type="checkbox" value="60" class="score-checkbox"> 60-79 (Good)
                        </label>
                        <label class="score-option">
                            <input type="checkbox" value="40" class="score-checkbox"> 40-59 (Average)
                        </label>
                    </div>
                </div>

                <div class="filter-group">
                    <h3>Price Range</h3>
                    <div class="price-range">
                        <input type="range" min="0" max="200" value="200" class="price-slider" id="priceRange">
                        <div class="price-inputs">
                            <input type="number" id="minPrice" placeholder="Min" value="0">
                            <span>-</span>
                            <input type="number" id="maxPrice" placeholder="Max" value="200">
                        </div>
                    </div>
                </div>

                <div class="filter-group">
                    <h3>Certifications</h3>
                    <label class="cert-option">
                        <input type="checkbox" value="FSC"> FSC Certified
                    </label>
                    <label class="cert-option">
                        <input type="checkbox" value="GOTS"> GOTS Certified
                    </label>
                    <label class="cert-option">
                        <input type="checkbox" value="Energy Star"> Energy Star
                    </label>
                </div>

                <button class="btn btn-secondary btn-block" id="resetFilters">Reset Filters</button>
            </aside>

            <!-- Products Grid -->
            <div class="products-content">
                <div class="products-header">
                    <div class="results-count">
                        Showing <span id="productCount"><?php echo count($products); ?></span> products
                    </div>
                    <div class="sort-options">
                        <label for="sortBy">Sort by:</label>
                        <select id="sortBy" class="sort-select">
                            <option value="default">Default</option>
                            <option value="score_high">Highest Score</option>
                            <option value="price_low">Price: Low to High</option>
                            <option value="price_high">Price: High to Low</option>
                        </select>
                    </div>
                </div>

                <div class="products-grid" id="productsGrid">
                    <?php if(count($products) > 0): ?>
                        <?php foreach($products as $product): ?>
                            <div class="product-card" data-product-id="<?php echo $product['id']; ?>">
                                <div class="product-badge">
                                    <?php if($product['sustainability_score'] >= 80): ?>
                                        <span class="badge eco-friendly">🌿 Eco-Friendly</span>
                                    <?php elseif($product['sustainability_score'] >= 60): ?>
                                        <span class="badge sustainable">✅ Sustainable</span>
                                    <?php endif; ?>
                                </div>
                                <div class="product-image">
                                    <img src="<?php echo BASE_URL . ($product['image_url'] ?? '/assets/images/placeholder.jpg'); ?>" 
                                         alt="<?php echo htmlspecialchars($product['name']); ?>">
                                    <button class="favorite-btn" data-product-id="<?php echo $product['id']; ?>">
                                        ♥
                                    </button>
                                </div>
                                <div class="product-info">
                                    <h3><?php echo htmlspecialchars($product['name']); ?></h3>
                                    <div class="product-category"><?php echo htmlspecialchars($product['category']); ?></div>
                                    <div class="sustainability-score">
                                        <div class="score-circle">
                                            <svg viewBox="0 0 36 36" class="circular-chart">
                                                <path class="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                                <path class="circle" stroke-dasharray="<?php echo $product['sustainability_score']; ?>, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                                <text x="18" y="20.35" class="percentage"><?php echo $product['sustainability_score']; ?>%</text>
                                            </svg>
                                        </div>
                                    </div>
                                    <div class="product-metrics">
                                        <div class="metric">
                                            <span class="metric-icon">🌍</span>
                                            <span class="metric-value"><?php echo $product['carbon_footprint']; ?> kg CO₂</span>
                                        </div>
                                        <div class="metric">
                                            <span class="metric-icon">💧</span>
                                            <span class="metric-value"><?php echo number_format($product['water_usage']); ?> L</span>
                                        </div>
                                    </div>
                                    <div class="product-price">$<?php echo number_format($product['price'], 2); ?></div>
                                    <div class="product-actions">
                                        <a href="<?php echo BASE_URL; ?>/product-detail.php?id=<?php echo $product['id']; ?>" class="btn btn-primary btn-sm">View Details</a>
                                        <button class="btn btn-secondary btn-sm compare-btn" data-product-id="<?php echo $product['id']; ?>">Compare</button>
                                    </div>
                                </div>
                            </div>
                        <?php endforeach; ?>
                    <?php else: ?>
                        <div class="no-products">
                            <p>No products found in this category.</p>
                            <a href="<?php echo BASE_URL; ?>/products.php" class="btn btn-primary">View All Products</a>
                        </div>
                    <?php endif; ?>
                </div>

                <!-- Pagination -->
                <?php if(isset($totalPages) && $totalPages > 1): ?>
                    <div class="pagination" id="pagination">
                        <?php if($currentPage > 1): ?>
                            <a href="?page=<?php echo $currentPage - 1; ?><?php echo isset($_GET['category']) ? '&category=' . urlencode($_GET['category']) : ''; ?>" class="page-link">« Previous</a>
                        <?php endif; ?>
                        
                        <?php for($i = 1; $i <= $totalPages; $i++): ?>
                            <?php if($i == $currentPage): ?>
                                <span class="page-link active"><?php echo $i; ?></span>
                            <?php else: ?>
                                <a href="?page=<?php echo $i; ?><?php echo isset($_GET['category']) ? '&category=' . urlencode($_GET['category']) : ''; ?>" class="page-link"><?php echo $i; ?></a>
                            <?php endif; ?>
                        <?php endfor; ?>
                        
                        <?php if($currentPage < $totalPages): ?>
                            <a href="?page=<?php echo $currentPage + 1; ?><?php echo isset($_GET['category']) ? '&category=' . urlencode($_GET['category']) : ''; ?>" class="page-link">Next »</a>
                        <?php endif; ?>
                    </div>
                <?php endif; ?>
            </div>
        </div>
    </div>
</main>

<!-- Products Page Styles -->
<style>
.page-header {
    background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
    color: white;
    padding: 60px 0;
    text-align: center;
    margin-bottom: 40px;
}

.page-header h1 {
    font-size: 2.5rem;
    margin-bottom: 10px;
}

.products-layout {
    display: grid;
    grid-template-columns: 280px 1fr;
    gap: 40px;
    margin-bottom: 60px;
}

.filters-sidebar {
    background: var(--bg-primary);
    border-radius: var(--radius-lg);
    padding: 20px;
    box-shadow: var(--shadow);
    position: sticky;
    top: 100px;
    height: fit-content;
}

.filter-group {
    margin-bottom: 25px;
    padding-bottom: 20px;
    border-bottom: 1px solid var(--border-color);
}

.filter-group h3 {
    margin-bottom: 15px;
    font-size: 1.1rem;
}

.category-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.category-link {
    padding: 8px 12px;
    color: var(--text-primary);
    text-decoration: none;
    border-radius: var(--radius-md);
    transition: all 0.3s;
}

.category-link:hover,
.category-link.active {
    background: var(--primary-color);
    color: white;
}

.score-option,
.cert-option {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 10px;
    cursor: pointer;
}

.price-range {
    margin-top: 10px;
}

.price-slider {
    width: 100%;
    margin-bottom: 15px;
}

.price-inputs {
    display: flex;
    align-items: center;
    gap: 10px;
}

.price-inputs input {
    width: 80px;
    padding: 5px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
}

.btn-block {
    width: 100%;
}

.products-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
    flex-wrap: wrap;
    gap: 15px;
}

.results-count {
    color: var(--text-secondary);
}

.sort-select {
    padding: 8px 12px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-primary);
}

.products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 30px;
}

.product-card {
    position: relative;
    background: var(--bg-primary);
    border-radius: var(--radius-lg);
    overflow: hidden;
    box-shadow: var(--shadow);
    transition: transform 0.3s;
}

.product-card:hover {
    transform: translateY(-5px);
}

.product-badge {
    position: absolute;
    top: 10px;
    left: 10px;
    z-index: 1;
}

.badge {
    padding: 5px 10px;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: bold;
}

.badge.eco-friendly {
    background: var(--success-color);
    color: white;
}

.badge.sustainable {
    background: var(--info-color);
    color: white;
}

.product-image {
    position: relative;
    width: 100%;
    height: 200px;
    overflow: hidden;
}

.product-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.favorite-btn {
    position: absolute;
    top: 10px;
    right: 10px;
    background: white;
    border: none;
    width: 35px;
    height: 35px;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s;
}

.favorite-btn:hover {
    background: var(--danger-color);
    color: white;
}

.favorite-btn.active {
    background: var(--danger-color);
    color: white;
}

.product-info {
    padding: 20px;
}

.product-info h3 {
    margin-bottom: 5px;
    font-size: 1.1rem;
}

.product-category {
    color: var(--text-secondary);
    font-size: 0.85rem;
    margin-bottom: 15px;
}

.sustainability-score {
    margin: 15px 0;
}

.score-circle {
    width: 80px;
    height: 80px;
    margin: 0 auto;
}

.circular-chart {
    width: 100%;
    height: 100%;
}

.circle-bg {
    fill: none;
    stroke: var(--border-color);
    stroke-width: 3;
}

.circle {
    fill: none;
    stroke: var(--primary-color);
    stroke-width: 3;
    stroke-linecap: round;
    animation: progress 1s ease-out forwards;
}

@keyframes progress {
    0% {
        stroke-dasharray: 0, 100;
    }
}

.percentage {
    fill: var(--text-primary);
    font-size: 8px;
    text-anchor: middle;
    dominant-baseline: middle;
}

.product-metrics {
    display: flex;
    justify-content: space-between;
    margin: 15px 0;
    padding: 10px;
    background: var(--bg-secondary);
    border-radius: var(--radius-md);
}

.metric {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 0.85rem;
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
}

.product-actions .btn {
    flex: 1;
}

.pagination {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-top: 40px;
}

.page-link {
    padding: 8px 15px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    text-decoration: none;
    color: var(--text-primary);
    transition: all 0.3s;
}

.page-link:hover,
.page-link.active {
    background: var(--primary-color);
    color: white;
    border-color: var(--primary-color);
}

.no-products {
    text-align: center;
    padding: 60px;
    background: var(--bg-secondary);
    border-radius: var(--radius-lg);
}

@media (max-width: 992px) {
    .products-layout {
        grid-template-columns: 1fr;
    }
    
    .filters-sidebar {
        position: static;
    }
}

@media (max-width: 768px) {
    .products-grid {
        grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
        gap: 20px;
    }
    
    .products-header {
        flex-direction: column;
        align-items: flex-start;
    }
}
</style>

<script>
// Add to compare functionality
document.querySelectorAll('.compare-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const productId = this.dataset.productId;
        window.location.href = `compare.php?ids=${productId}`;
    });
});

// Favorite functionality
document.querySelectorAll('.favorite-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        this.classList.toggle('active');
        // AJAX call to save favorite would go here
    });
});

// Filter functionality
document.getElementById('resetFilters')?.addEventListener('click', function() {
    window.location.href = 'products.php';
});
</script>