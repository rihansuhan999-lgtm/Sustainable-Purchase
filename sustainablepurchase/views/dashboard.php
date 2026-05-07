<?php
// views/dashboard.php
// User dashboard view - displays user stats, activity, and personalized content
?>

<main>
    <!-- Welcome Section -->
    <div class="dashboard-welcome">
        <div class="container">
            <div class="welcome-content">
                <div class="welcome-text">
                    <h1>Welcome back, <?php echo htmlspecialchars($user['full_name'] ?? $user['username']); ?>! 👋</h1>
                    <p>Track your sustainable journey and see your positive impact on the planet.</p>
                </div>
                <div class="welcome-date">
                    <div class="date-badge">
                        <span class="date-day"><?php echo date('d'); ?></span>
                        <span class="date-month"><?php echo date('M'); ?></span>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="container">
        <!-- Stats Cards -->
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon">🌿</div>
                <div class="stat-info">
                    <div class="stat-value"><?php echo number_format($user['points'] ?? 0); ?></div>
                    <div class="stat-label">Eco Points</div>
                    <div class="stat-trend positive">+<?php echo number_format($pointsEarnedThisMonth ?? 0); ?> this month</div>
                </div>
            </div>

            <div class="stat-card">
                <div class="stat-icon">🏆</div>
                <div class="stat-info">
                    <div class="stat-value"><?php echo count($redeemedRewards ?? []); ?></div>
                    <div class="stat-label">Rewards Redeemed</div>
                    <div class="stat-trend"><?php echo $availableRewardsCount ?? 0; ?> available</div>
                </div>
            </div>

            <div class="stat-card">
                <div class="stat-icon">🌍</div>
                <div class="stat-info">
                    <div class="stat-value"><?php echo number_format($totalCarbonSaved ?? 0); ?> kg</div>
                    <div class="stat-label">CO₂ Saved</div>
                    <div class="stat-trend positive">-<?php echo number_format($monthlyCarbonSaved ?? 0); ?> kg this month</div>
                </div>
            </div>

            <div class="stat-card">
                <div class="stat-icon">💧</div>
                <div class="stat-info">
                    <div class="stat-value"><?php echo number_format($totalWaterSaved ?? 0); ?> L</div>
                    <div class="stat-label">Water Saved</div>
                    <div class="stat-trend positive">-<?php echo number_format($monthlyWaterSaved ?? 0); ?> L this month</div>
                </div>
            </div>

            <div class="stat-card">
                <div class="stat-icon">🔄</div>
                <div class="stat-info">
                    <div class="stat-value"><?php echo number_format($totalComparisons ?? 0); ?></div>
                    <div class="stat-label">Products Compared</div>
                    <div class="stat-trend">+<?php echo $monthlyComparisons ?? 0; ?> this month</div>
                </div>
            </div>

            <div class="stat-card">
                <div class="stat-icon">⭐</div>
                <div class="stat-info">
                    <div class="stat-value"><?php echo $impactScore ?? 85; ?>/100</div>
                    <div class="stat-label">Impact Score</div>
                    <div class="stat-trend positive">+<?php echo $scoreIncrease ?? 5; ?> points</div>
                </div>
            </div>
        </div>

        <!-- Charts Section -->
        <div class="charts-section">
            <div class="chart-container">
                <div class="chart-header">
                    <h3>Points History</h3>
                    <select id="pointsChartPeriod" class="period-select">
                        <option value="week">Last 7 Days</option>
                        <option value="month" selected>Last 30 Days</option>
                        <option value="year">Last Year</option>
                    </select>
                </div>
                <div class="chart-wrapper" id="pointsChart">
                    <!-- Points chart will be rendered here -->
                    <canvas id="pointsChartCanvas"></canvas>
                </div>
            </div>

            <div class="chart-container">
                <div class="chart-header">
                    <h3>Impact Breakdown</h3>
                </div>
                <div class="impact-chart" id="impactChart">
                    <div class="impact-item">
                        <div class="impact-label">Carbon Reduction</div>
                        <div class="impact-bar-container">
                            <div class="impact-bar" style="width: <?php echo $carbonReductionPercent ?? 65; ?>%; background: #2ecc71;"></div>
                        </div>
                        <div class="impact-percent"><?php echo $carbonReductionPercent ?? 65; ?>%</div>
                    </div>
                    <div class="impact-item">
                        <div class="impact-label">Water Conservation</div>
                        <div class="impact-bar-container">
                            <div class="impact-bar" style="width: <?php echo $waterConservationPercent ?? 70; ?>%; background: #3498db;"></div>
                        </div>
                        <div class="impact-percent"><?php echo $waterConservationPercent ?? 70; ?>%</div>
                    </div>
                    <div class="impact-item">
                        <div class="impact-label">Waste Reduction</div>
                        <div class="impact-bar-container">
                            <div class="impact-bar" style="width: <?php echo $wasteReductionPercent ?? 55; ?>%; background: #f39c12;"></div>
                        </div>
                        <div class="impact-percent"><?php echo $wasteReductionPercent ?? 55; ?>%</div>
                    </div>
                    <div class="impact-item">
                        <div class="impact-label">Energy Savings</div>
                        <div class="impact-bar-container">
                            <div class="impact-bar" style="width: <?php echo $energySavingsPercent ?? 60; ?>%; background: #9b59b6;"></div>
                        </div>
                        <div class="impact-percent"><?php echo $energySavingsPercent ?? 60; ?>%</div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Two Column Layout -->
        <div class="dashboard-two-column">
            <!-- Recent Activity -->
            <div class="recent-activity">
                <div class="section-header">
                    <h3>Recent Activity</h3>
                    <a href="#" class="view-all">View All →</a>
                </div>
                <div class="activity-list">
                    <?php if(isset($recentActivities) && !empty($recentActivities)): ?>
                        <?php foreach($recentActivities as $activity): ?>
                            <div class="activity-item">
                                <div class="activity-icon <?php echo $activity['type']; ?>">
                                    <?php echo getActivityIcon($activity['type']); ?>
                                </div>
                                <div class="activity-details">
                                    <div class="activity-title"><?php echo htmlspecialchars($activity['title']); ?></div>
                                    <div class="activity-time"><?php echo timeAgo($activity['created_at']); ?></div>
                                </div>
                                <div class="activity-points <?php echo $activity['points'] > 0 ? 'positive' : 'negative'; ?>">
                                    <?php echo $activity['points'] > 0 ? '+' : ''; ?><?php echo number_format($activity['points']); ?> pts
                                </div>
                            </div>
                        <?php endforeach; ?>
                    <?php else: ?>
                        <div class="no-activity">
                            <p>No recent activity yet.</p>
                            <a href="<?php echo BASE_URL; ?>/products.php" class="btn btn-sm btn-primary">Start Comparing Products</a>
                        </div>
                    <?php endif; ?>
                </div>
            </div>

            <!-- Recommended Products -->
            <div class="recommendations">
                <div class="section-header">
                    <h3>Recommended For You</h3>
                    <a href="<?php echo BASE_URL; ?>/products.php" class="view-all">View All →</a>
                </div>
                <div class="recommendations-list">
                    <?php if(isset($recommendedProducts) && !empty($recommendedProducts)): ?>
                        <?php foreach($recommendedProducts as $product): ?>
                            <div class="recommendation-card">
                                <img src="<?php echo BASE_URL . ($product['image_url'] ?? '/assets/images/placeholder.jpg'); ?>" 
                                     alt="<?php echo htmlspecialchars($product['name']); ?>">
                                <div class="recommendation-info">
                                    <h4><?php echo htmlspecialchars($product['name']); ?></h4>
                                    <div class="sustainability-score">Score: <?php echo $product['sustainability_score']; ?>/100</div>
                                    <div class="price">$<?php echo number_format($product['price'], 2); ?></div>
                                    <a href="<?php echo BASE_URL; ?>/product-detail.php?id=<?php echo $product['id']; ?>" class="btn btn-sm btn-primary">View</a>
                                </div>
                            </div>
                        <?php endforeach; ?>
                    <?php else: ?>
                        <div class="no-recommendations">
                            <p>Browse products to get personalized recommendations.</p>
                        </div>
                    <?php endif; ?>
                </div>
            </div>
        </div>

        <!-- Rewards Section -->
        <div class="dashboard-rewards">
            <div class="section-header">
                <h3>Your Recent Rewards</h3>
                <a href="<?php echo BASE_URL; ?>/rewards.php" class="view-all">Browse More Rewards →</a>
            </div>
            <?php if(isset($redeemedRewards) && !empty($redeemedRewards)): ?>
                <div class="rewards-grid">
                    <?php foreach(array_slice($redeemedRewards, 0, 3) as $reward): ?>
                        <div class="reward-card-mini">
                            <div class="reward-icon">🎁</div>
                            <div class="reward-info">
                                <div class="reward-name"><?php echo htmlspecialchars($reward['name']); ?></div>
                                <div class="reward-date">Redeemed: <?php echo date('M d, Y', strtotime($reward['redeemed_at'])); ?></div>
                            </div>
                            <div class="reward-points">-<?php echo number_format($reward['points_spent']); ?> pts</div>
                        </div>
                    <?php endforeach; ?>
                </div>
            <?php else: ?>
                <div class="no-rewards">
                    <p>You haven't redeemed any rewards yet.</p>
                    <a href="<?php echo BASE_URL; ?>/rewards.php" class="btn btn-sm btn-secondary">Explore Rewards</a>
                </div>
            <?php endif; ?>
        </div>

        <!-- Quick Actions -->
        <div class="quick-actions">
            <h3>Quick Actions</h3>
            <div class="actions-grid">
                <a href="<?php echo BASE_URL; ?>/products.php" class="action-card">
                    <div class="action-icon">🛍️</div>
                    <div class="action-text">Browse Products</div>
                </a>
                <a href="<?php echo BASE_URL; ?>/compare.php" class="action-card">
                    <div class="action-icon">🔄</div>
                    <div class="action-text">Compare Products</div>
                </a>
                <a href="<?php echo BASE_URL; ?>/rewards.php" class="action-card">
                    <div class="action-icon">🎁</div>
                    <div class="action-text">Redeem Rewards</div>
                </a>
                <a href="<?php echo BASE_URL; ?>/learn.php" class="action-card">
                    <div class="action-icon">📚</div>
                    <div class="action-text">Learn More</div>
                </a>
                <a href="<?php echo BASE_URL; ?>/profile.php" class="action-card">
                    <div class="action-icon">👤</div>
                    <div class="action-text">Edit Profile</div>
                </a>
                <a href="#" id="shareImpactBtn" class="action-card">
                    <div class="action-icon">📤</div>
                    <div class="action-text">Share Your Impact</div>
                </a>
            </div>
        </div>

        <!-- Eco Tips -->
        <div class="eco-tips">
            <div class="tips-header">
                <h3>💡 Daily Eco Tips</h3>
                <button class="next-tip-btn" id="nextTipBtn">Next Tip →</button>
            </div>
            <div class="tips-carousel" id="tipsCarousel">
                <div class="tip-item active">
                    <p>🌿 Switching to LED bulbs can save up to 75% energy!</p>
                </div>
                <div class="tip-item">
                    <p>💧 Taking shorter showers saves up to 10 gallons of water per day.</p>
                </div>
                <div class="tip-item">
                    <p>♻️ Recycling one aluminum can saves enough energy to power a TV for 3 hours.</p>
                </div>
                <div class="tip-item">
                    <p>🚗 Carpooling reduces carbon emissions by up to 30% per person.</p>
                </div>
                <div class="tip-item">
                    <p>🥤 Using a reusable water bottle prevents 156 plastic bottles per year.</p>
                </div>
            </div>
        </div>
    </div>
</main>

<!-- Dashboard Styles -->
<style>
.dashboard-welcome {
    background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
    color: white;
    padding: 40px 0;
    margin-bottom: 40px;
}

.welcome-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;
}

.welcome-text h1 {
    font-size: 2rem;
    margin-bottom: 10px;
}

.welcome-text p {
    opacity: 0.9;
}

.date-badge {
    background: rgba(255,255,255,0.2);
    border-radius: var(--radius-lg);
    padding: 10px;
    text-align: center;
    min-width: 80px;
}

.date-day {
    font-size: 2rem;
    font-weight: bold;
    display: block;
    line-height: 1;
}

.date-month {
    font-size: 0.9rem;
    text-transform: uppercase;
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 20px;
    margin-bottom: 40px;
}

.stat-card {
    background: var(--bg-primary);
    border-radius: var(--radius-lg);
    padding: 20px;
    display: flex;
    align-items: center;
    gap: 15px;
    box-shadow: var(--shadow);
    transition: transform 0.3s;
}

.stat-card:hover {
    transform: translateY(-3px);
}

.stat-icon {
    font-size: 48px;
}

.stat-info {
    flex: 1;
}

.stat-value {
    font-size: 1.8rem;
    font-weight: bold;
    color: var(--primary-color);
}

.stat-label {
    color: var(--text-secondary);
    margin: 5px 0;
}

.stat-trend {
    font-size: 0.85rem;
}

.stat-trend.positive {
    color: var(--success-color);
}

.stat-trend.negative {
    color: var(--danger-color);
}

.charts-section {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    gap: 30px;
    margin-bottom: 40px;
}

.chart-container {
    background: var(--bg-primary);
    border-radius: var(--radius-lg);
    padding: 20px;
    box-shadow: var(--shadow);
}

.chart-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    flex-wrap: wrap;
    gap: 10px;
}

.chart-header h3 {
    margin: 0;
}

.period-select {
    padding: 5px 10px;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    background: var(--bg-primary);
}

.chart-wrapper {
    min-height: 300px;
    position: relative;
}

.impact-chart {
    margin-top: 20px;
}

.impact-item {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 20px;
}

.impact-label {
    width: 140px;
    font-size: 0.9rem;
}

.impact-bar-container {
    flex: 1;
    height: 30px;
    background: var(--bg-secondary);
    border-radius: var(--radius-md);
    overflow: hidden;
}

.impact-bar {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding-right: 10px;
    color: white;
    font-size: 0.85rem;
    font-weight: bold;
    transition: width 1s ease;
}

.impact-percent {
    width: 45px;
    font-weight: bold;
}

.dashboard-two-column {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 30px;
    margin-bottom: 40px;
}

.recent-activity,
.recommendations {
    background: var(--bg-primary);
    border-radius: var(--radius-lg);
    padding: 20px;
    box-shadow: var(--shadow);
}

.section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 2px solid var(--border-color);
}

.section-header h3 {
    margin: 0;
}

.view-all {
    color: var(--primary-color);
    text-decoration: none;
    font-size: 0.9rem;
}

.view-all:hover {
    text-decoration: underline;
}

.activity-list {
    max-height: 400px;
    overflow-y: auto;
}

.activity-item {
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 12px;
    border-bottom: 1px solid var(--border-color);
    transition: background 0.3s;
}

.activity-item:hover {
    background: var(--bg-secondary);
}

.activity-icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
}

.activity-icon.compare {
    background: #e3f2fd;
}

.activity-icon.redeem {
    background: #fff3e0;
}

.activity-icon.review {
    background: #e8f5e9;
}

.activity-icon.share {
    background: #fce4ec;
}

.activity-details {
    flex: 1;
}

.activity-title {
    font-weight: 500;
    margin-bottom: 4px;
}

.activity-time {
    font-size: 0.8rem;
    color: var(--text-secondary);
}

.activity-points {
    font-weight: bold;
}

.activity-points.positive {
    color: var(--success-color);
}

.activity-points.negative {
    color: var(--danger-color);
}

.recommendations-list {
    max-height: 400px;
    overflow-y: auto;
}

.recommendation-card {
    display: flex;
    gap: 15px;
    padding: 12px;
    border-bottom: 1px solid var(--border-color);
    transition: transform 0.3s;
}

.recommendation-card:hover {
    transform: translateX(5px);
}

.recommendation-card img {
    width: 80px;
    height: 80px;
    object-fit: cover;
    border-radius: var(--radius-md);
}

.recommendation-info {
    flex: 1;
}

.recommendation-info h4 {
    margin-bottom: 5px;
    font-size: 1rem;
}

.sustainability-score {
    font-size: 0.85rem;
    color: var(--text-secondary);
    margin-bottom: 5px;
}

.price {
    font-weight: bold;
    color: var(--primary-color);
    margin-bottom: 8px;
}

.dashboard-rewards {
    background: linear-gradient(135deg, #fff3e0, #ffe0b2);
    border-radius: var(--radius-lg);
    padding: 20px;
    margin-bottom: 40px;
}

.rewards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 15px;
}

.reward-card-mini {
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 15px;
    background: white;
    border-radius: var(--radius-md);
}

.reward-icon {
    font-size: 32px;
}

.reward-info {
    flex: 1;
}

.reward-name {
    font-weight: bold;
    margin-bottom: 4px;
}

.reward-date {
    font-size: 0.8rem;
    color: var(--text-secondary);
}

.reward-points {
    color: var(--danger-color);
    font-weight: bold;
}

.quick-actions {
    margin-bottom: 40px;
}

.quick-actions h3 {
    margin-bottom: 20px;
}

.actions-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 15px;
}

.action-card {
    background: var(--bg-primary);
    border-radius: var(--radius-lg);
    padding: 20px;
    text-align: center;
    text-decoration: none;
    color: var(--text-primary);
    transition: all 0.3s;
    box-shadow: var(--shadow);
}

.action-card:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-lg);
}

.action-icon {
    font-size: 32px;
    margin-bottom: 10px;
}

.action-text {
    font-size: 0.9rem;
    font-weight: 500;
}

.eco-tips {
    background: linear-gradient(135deg, #e8f5e9, #c8e6c9);
    border-radius: var(--radius-lg);
    padding: 20px;
    margin-bottom: 40px;
}

.tips-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
}

.tips-header h3 {
    margin: 0;
}

.next-tip-btn {
    background: var(--primary-color);
    color: white;
    border: none;
    padding: 8px 16px;
    border-radius: var(--radius-md);
    cursor: pointer;
    transition: background 0.3s;
}

.next-tip-btn:hover {
    background: var(--primary-dark);
}

.tips-carousel {
    position: relative;
}

.tip-item {
    display: none;
    animation: fadeIn 0.5s ease;
}

.tip-item.active {
    display: block;
}

.tip-item p {
    font-size: 1.1rem;
    margin: 0;
    padding: 10px;
    background: white;
    border-radius: var(--radius-md);
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.no-activity,
.no-recommendations,
.no-rewards {
    text-align: center;
    padding: 40px 20px;
    color: var(--text-secondary);
}

.btn-sm {
    padding: 5px 12px;
    font-size: 0.85rem;
}

/* Chart.js canvas styling */
canvas {
    max-width: 100%;
    height: auto;
}

/* Responsive */
@media (max-width: 1024px) {
    .stats-grid {
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    }
    
    .charts-section {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 768px) {
    .dashboard-welcome {
        padding: 30px 0;
    }
    
    .welcome-text h1 {
        font-size: 1.5rem;
    }
    
    .dashboard-two-column {
        grid-template-columns: 1fr;
        gap: 20px;
    }
    
    .stats-grid {
        grid-template-columns: 1fr;
    }
    
    .actions-grid {
        grid-template-columns: repeat(2, 1fr);
    }
    
    .impact-item {
        flex-wrap: wrap;
    }
    
    .impact-label {
        width: 100%;
    }
}

@media (max-width: 480px) {
    .actions-grid {
        grid-template-columns: 1fr;
    }
    
    .rewards-grid {
        grid-template-columns: 1fr;
    }
}
</style>

<script>
// Tip Carousel Functionality
let currentTip = 0;
const tips = document.querySelectorAll('.tip-item');
const nextBtn = document.getElementById('nextTipBtn');

function showTip(index) {
    tips.forEach((tip, i) => {
        tip.classList.toggle('active', i === index);
    });
}

function nextTip() {
    currentTip = (currentTip + 1) % tips.length;
    showTip(currentTip);
}

if (nextBtn) {
    nextBtn.addEventListener('click', nextTip);
}

// Auto-rotate tips every 10 seconds
let tipInterval = setInterval(nextTip, 10000);

// Pause on hover
const tipsCarousel = document.getElementById('tipsCarousel');
if (tipsCarousel) {
    tipsCarousel.addEventListener('mouseenter', () => clearInterval(tipInterval));
    tipsCarousel.addEventListener('mouseleave', () => {
        tipInterval = setInterval(nextTip, 10000);
    });
}

// Points Chart (using Chart.js if available)
document.addEventListener('DOMContentLoaded', function() {
    // Simple bar chart using HTML/CSS if Chart.js not available
    const pointsData = <?php echo json_encode($pointsHistory ?? [0, 50, 120, 180, 250, 320, 400]); ?>;
    const maxPoints = Math.max(...pointsData);
    
    const chartContainer = document.getElementById('pointsChart');
    if (chartContainer && !document.getElementById('pointsChartCanvas')) {
        const barsHtml = pointsData.map((points, index) => `
            <div class="chart-bar-container">
                <div class="chart-bar" style="height: ${(points / maxPoints) * 200}px;"></div>
                <div class="chart-label">${index + 1}</div>
                <div class="chart-value">${points}</div>
            </div>
        `).join('');
        
        chartContainer.innerHTML = `
            <div class="simple-bar-chart">
                ${barsHtml}
            </div>
            <style>
                .simple-bar-chart {
                    display: flex;
                    align-items: flex-end;
                    gap: 20px;
                    justify-content: center;
                    height: 250px;
                    padding: 20px;
                }
                .chart-bar-container {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 8px;
                }
                .chart-bar {
                    width: 40px;
                    background: linear-gradient(to top, var(--primary-color), var(--primary-light));
                    border-radius: 4px 4px 0 0;
                    transition: height 0.5s ease;
                }
                .chart-label {
                    font-size: 12px;
                    color: var(--text-secondary);
                }
                .chart-value {
                    font-size: 11px;
                    font-weight: bold;
                }
                @media (max-width: 768px) {
                    .chart-bar {
                        width: 25px;
                    }
                    .simple-bar-chart {
                        gap: 10px;
                    }
                }
            </style>
        `;
    }
});

// Share Impact Button
document.getElementById('shareImpactBtn')?.addEventListener('click', function() {
    const totalCarbon = <?php echo $totalCarbonSaved ?? 0; ?>;
    const totalWater = <?php echo $totalWaterSaved ?? 0; ?>;
    const shareText = `I've saved ${totalCarbon} kg of CO₂ and ${totalWater.toLocaleString()} liters of water through sustainable choices! Join me at SustainableFinder 🌿`;
    
    if (navigator.share) {
        navigator.share({
            title: 'My Sustainable Impact',
            text: shareText,
            url: window.location.origin
        });
    } else {
        // Fallback - copy to clipboard
        navigator.clipboard.writeText(shareText);
        alert('Impact text copied to clipboard! Share it with your friends.');
    }
});

// Period selector for chart
document.getElementById('pointsChartPeriod')?.addEventListener('change', function() {
    const period = this.value;
    // This would normally fetch new data from server
    // For now, just show a message
    alert('Chart data for ' + period + ' would load here. This is a demo.');
});
</script>

<?php
// Helper functions for dashboard
function getActivityIcon($type) {
    $icons = [
        'compare' => '🔄',
        'redeem' => '🎁',
        'review' => '⭐',
        'share' => '📤',
        'login' => '🔑',
        'points' => '🌟',
        'profile' => '👤'
    ];
    return $icons[$type] ?? '📌';
}

function timeAgo($datetime) {
    $timestamp = strtotime($datetime);
    $now = time();
    $diff = $now - $timestamp;
    
    if ($diff < 60) {
        return $diff . ' seconds ago';
    } elseif ($diff < 3600) {
        return floor($diff / 60) . ' minutes ago';
    } elseif ($diff < 86400) {
        return floor($diff / 3600) . ' hours ago';
    } elseif ($diff < 604800) {
        return floor($diff / 86400) . ' days ago';
    } else {
        return date('M d, Y', $timestamp);
    }
}
?>