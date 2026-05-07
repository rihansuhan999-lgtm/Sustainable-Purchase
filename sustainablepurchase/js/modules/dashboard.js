/**
 * Dashboard Module
 * @description Handles user dashboard functionality including stats, charts, and activity
 */

const Dashboard = {
    // State
    state: {
        user: null,
        stats: {},
        recentActivity: [],
        recommendations: [],
        isLoading: true
    },
    
    // DOM Elements
    elements: {
        container: null,
        statsGrid: null,
        activityList: null,
        recommendationsGrid: null,
        welcomeMessage: null
    },
    
    // Initialize dashboard module
    init: function() {
        if (!AuthGuard.isAuthenticated()) {
            window.location.href = '/sustainable-site/login.php';
            return;
        }
        
        this.cacheElements();
        this.loadDashboardData();
        this.setupAutoRefresh();
    },
    
    // Cache DOM elements
    cacheElements: function() {
        this.elements.container = document.querySelector('.dashboard-container');
        this.elements.statsGrid = document.querySelector('.dashboard-stats');
        this.elements.activityList = document.querySelector('.activity-list');
        this.elements.recommendationsGrid = document.querySelector('.recommendations-grid');
        this.elements.welcomeMessage = document.querySelector('.welcome-message');
    },
    
    // Load dashboard data from API
    loadDashboardData: async function() {
        this.showLoading();
        
        try {
            const response = await API.user.getDashboard();
            if (response.success) {
                this.state.user = response.data.user;
                this.state.stats = response.data.stats;
                this.state.recentActivity = response.data.recent_activity || [];
                this.state.recommendations = response.data.recommendations || [];
                
                this.renderDashboard();
                this.renderCharts();
            } else {
                this.showError('Failed to load dashboard data');
            }
        } catch (error) {
            console.error('Dashboard load error:', error);
            this.showError('Network error. Please refresh the page.');
        } finally {
            this.hideLoading();
            this.state.isLoading = false;
        }
    },
    
    // Render dashboard
    renderDashboard: function() {
        this.renderWelcomeMessage();
        this.renderStats();
        this.renderActivity();
        this.renderRecommendations();
    },
    
    // Render welcome message
    renderWelcomeMessage: function() {
        if (this.elements.welcomeMessage) {
            const hour = new Date().getHours();
            let greeting = 'Good morning';
            if (hour >= 12) greeting = 'Good afternoon';
            if (hour >= 18) greeting = 'Good evening';
            
            this.elements.welcomeMessage.innerHTML = `
                <h2>${greeting}, ${this.state.user.full_name || this.state.user.username}!</h2>
                <p>Welcome back to your sustainable journey. You've made a difference!</p>
            `;
        }
    },
    
    // Render statistics
    renderStats: function() {
        if (!this.elements.statsGrid) return;
        
        const stats = [
            { 
                icon: '🌿', 
                label: 'Total Points', 
                value: Helpers.formatNumber(this.state.stats.total_points || 0),
                change: '+12%'
            },
            { 
                icon: '🏆', 
                label: 'Rewards Redeemed', 
                value: this.state.stats.rewards_redeemed || 0,
                change: '+2'
            },
            { 
                icon: '🌍', 
                label: 'Carbon Saved', 
                value: `${this.state.stats.carbon_saved || 0} kg`,
                change: '-5%'
            },
            { 
                icon: '💧', 
                label: 'Water Saved', 
                value: `${Helpers.formatNumber(this.state.stats.water_saved || 0)} L`,
                change: '-8%'
            },
            { 
                icon: '📅', 
                label: 'Member Since', 
                value: Helpers.formatDate(this.state.user.created_at, 'MMM YYYY'),
                change: null
            },
            { 
                icon: '⭐', 
                label: 'Impact Score', 
                value: `${this.state.stats.impact_score || 0}/100`,
                change: '+5'
            }
        ];
        
        const statsHTML = stats.map(stat => `
            <div class="stat-card">
                <div class="stat-icon">${stat.icon}</div>
                <div class="stat-info">
                    <div class="stat-value">${stat.value}</div>
                    <div class="stat-label">${stat.label}</div>
                    ${stat.change ? `
                        <div class="stat-change ${stat.change.startsWith('+') ? 'positive' : 'negative'}">
                            ${stat.change}
                        </div>
                    ` : ''}
                </div>
            </div>
        `).join('');
        
        this.elements.statsGrid.innerHTML = statsHTML;
    },
    
    // Render recent activity
    renderActivity: function() {
        if (!this.elements.activityList) return;
        
        if (this.state.recentActivity.length === 0) {
            this.elements.activityList.innerHTML = '<div class="no-activity">No recent activity yet. Start comparing products!</div>';
            return;
        }
        
        const activityHTML = this.state.recentActivity.map(activity => `
            <div class="activity-item">
                <div class="activity-icon">${this.getActivityIcon(activity.type)}</div>
                <div class="activity-details">
                    <div class="activity-title">${activity.title}</div>
                    <div class="activity-time">${Helpers.timeAgo(activity.created_at)}</div>
                </div>
                <div class="activity-points ${activity.points > 0 ? 'positive' : 'negative'}">
                    ${activity.points > 0 ? '+' : ''}${activity.points} pts
                </div>
            </div>
        `).join('');
        
        this.elements.activityList.innerHTML = activityHTML;
    },
    
    // Get activity icon based on type
    getActivityIcon: function(type) {
        const icons = {
            'compare': '🔄',
            'redeem': '🎁',
            'review': '✍️',
            'share': '📤',
            'login': '🔑',
            'referral': '👥'
        };
        return icons[type] || '📌';
    },
    
    // Render recommendations
    renderRecommendations: function() {
        if (!this.elements.recommendationsGrid) return;
        
        if (this.state.recommendations.length === 0) {
            this.elements.recommendationsGrid.innerHTML = '<div class="no-recommendations">No recommendations available. Browse products to get personalized suggestions!</div>';
            return;
        }
        
        const recommendationsHTML = this.state.recommendations.map(product => `
            <div class="recommendation-card">
                <img src="${product.image_url || '/assets/images/placeholder.jpg'}" alt="${product.name}">
                <div class="recommendation-info">
                    <h4>${product.name}</h4>
                    <div class="sustainability-score">Score: ${product.sustainability_score}/100</div>
                    <div class="price">${Helpers.formatPrice(product.price)}</div>
                    <a href="/sustainable-site/product-detail.php?id=${product.id}" class="btn btn-sm">View</a>
                </div>
            </div>
        `).join('');
        
        this.elements.recommendationsGrid.innerHTML = recommendationsHTML;
    },
    
    // Render charts (using simple HTML/CSS charts)
    renderCharts: function() {
        this.renderSustainabilityChart();
        this.renderPointsChart();
        this.renderImpactRadar();
    },
    
    // Render sustainability impact chart
    renderSustainabilityChart: function() {
        const chartContainer = document.querySelector('.sustainability-chart');
        if (!chartContainer) return;
        
        const data = this.state.stats.sustainability_breakdown || {
            carbon_reduction: 65,
            water_conservation: 70,
            waste_reduction: 55,
            energy_savings: 60
        };
        
        chartContainer.innerHTML = `
            <div class="chart-title">Your Sustainability Impact</div>
            <div class="bar-chart">
                <div class="bar-item">
                    <span class="bar-label">Carbon Reduction</span>
                    <div class="bar-bg">
                        <div class="bar-fill" style="width: ${data.carbon_reduction}%; background: #2ecc71;"></div>
                    </div>
                    <span class="bar-value">${data.carbon_reduction}%</span>
                </div>
                <div class="bar-item">
                    <span class="bar-label">Water Conservation</span>
                    <div class="bar-bg">
                        <div class="bar-fill" style="width: ${data.water_conservation}%; background: #3498db;"></div>
                    </div>
                    <span class="bar-value">${data.water_conservation}%</span>
                </div>
                <div class="bar-item">
                    <span class="bar-label">Waste Reduction</span>
                    <div class="bar-bg">
                        <div class="bar-fill" style="width: ${data.waste_reduction}%; background: #f39c12;"></div>
                    </div>
                    <span class="bar-value">${data.waste_reduction}%</span>
                </div>
                <div class="bar-item">
                    <span class="bar-label">Energy Savings</span>
                    <div class="bar-bg">
                        <div class="bar-fill" style="width: ${data.energy_savings}%; background: #9b59b6;"></div>
                    </div>
                    <span class="bar-value">${data.energy_savings}%</span>
                </div>
            </div>
        `;
        
        // Add chart styles
        this.addChartStyles();
    },
    
    // Render points history chart
    renderPointsChart: function() {
        const chartContainer = document.querySelector('.points-chart');
        if (!chartContainer) return;
        
        const pointsHistory = this.state.stats.points_history || [0, 50, 120, 180, 220, 350];
        const maxPoints = Math.max(...pointsHistory);
        
        const barsHTML = pointsHistory.map((points, index) => {
            const height = (points / maxPoints) * 100;
            return `
                <div class="chart-bar-column">
                    <div class="chart-bar" style="height: ${height}%"></div>
                    <div class="chart-label">Week ${index + 1}</div>
                    <div class="chart-value">${points}</div>
                </div>
            `;
        }).join('');
        
        chartContainer.innerHTML = `
            <div class="chart-title">Points History (Last 6 Weeks)</div>
            <div class="bar-chart-horizontal">
                ${barsHTML}
            </div>
        `;
    },
    
    // Render impact radar (simple representation)
    renderImpactRadar: function() {
        const radarContainer = document.querySelector('.impact-radar');
        if (!radarContainer) return;
        
        const scores = this.state.stats.impact_scores || {
            eco_products: 75,
            carbon_footprint: 68,
            water_footprint: 72,
            recycling: 60,
            sustainable_lifestyle: 65
        };
        
        radarContainer.innerHTML = `
            <div class="chart-title">Your Impact Areas</div>
            <div class="radar-chart">
                ${Object.entries(scores).map(([key, value]) => `
                    <div class="radar-item">
                        <div class="radar-label">${this.formatLabel(key)}</div>
                        <div class="radar-bar">
                            <div class="radar-fill" style="width: ${value}%"></div>
                        </div>
                        <div class="radar-score">${value}%</div>
                    </div>
                `).join('')}
            </div>
        `;
    },
    
    // Format label for display
    formatLabel: function(key) {
        return key.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    },
    
    // Add chart styles
    addChartStyles: function() {
        if (document.querySelector('#dashboard-chart-styles')) return;
        
        const styles = document.createElement('style');
        styles.id = 'dashboard-chart-styles';
        styles.textContent = `
            .bar-chart, .radar-chart {
                margin-top: 20px;
            }
            
            .bar-item {
                margin-bottom: 15px;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .bar-label {
                width: 140px;
                font-size: 14px;
            }
            
            .bar-bg {
                flex: 1;
                height: 8px;
                background: #e0e0e0;
                border-radius: 4px;
                overflow: hidden;
            }
            
            .bar-fill {
                height: 100%;
                transition: width 0.5s ease;
            }
            
            .bar-value {
                width: 45px;
                font-size: 12px;
                font-weight: bold;
            }
            
            .bar-chart-horizontal {
                display: flex;
                align-items: flex-end;
                gap: 20px;
                margin-top: 20px;
                height: 200px;
            }
            
            .chart-bar-column {
                flex: 1;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 8px;
            }
            
            .chart-bar {
                width: 100%;
                background: #2ecc71;
                border-radius: 4px 4px 0 0;
                transition: height 0.5s ease;
                min-height: 2px;
            }
            
            .chart-label {
                font-size: 12px;
                color: #666;
            }
            
            .chart-value {
                font-size: 12px;
                font-weight: bold;
            }
            
            .radar-item {
                margin-bottom: 15px;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .radar-label {
                width: 140px;
                font-size: 14px;
            }
            
            .radar-bar {
                flex: 1;
                height: 8px;
                background: #e0e0e0;
                border-radius: 4px;
                overflow: hidden;
            }
            
            .radar-fill {
                height: 100%;
                background: #9b59b6;
                transition: width 0.5s ease;
            }
            
            .radar-score {
                width: 45px;
                font-size: 12px;
                font-weight: bold;
            }
            
            .stat-change {
                font-size: 11px;
                margin-top: 4px;
            }
            
            .stat-change.positive {
                color: #28a745;
            }
            
            .stat-change.negative {
                color: #dc3545;
            }
            
            .activity-item {
                display: flex;
                align-items: center;
                gap: 15px;
                padding: 12px;
                border-bottom: 1px solid #e0e0e0;
            }
            
            .activity-icon {
                font-size: 24px;
            }
            
            .activity-details {
                flex: 1;
            }
            
            .activity-title {
                font-weight: 500;
                margin-bottom: 4px;
            }
            
            .activity-time {
                font-size: 12px;
                color: #666;
            }
            
            .activity-points {
                font-weight: bold;
            }
            
            .activity-points.positive {
                color: #28a745;
            }
            
            .activity-points.negative {
                color: #dc3545;
            }
        `;
        document.head.appendChild(styles);
    },
    
    // Setup auto refresh (every 5 minutes)
    setupAutoRefresh: function() {
        setInterval(() => {
            if (!document.hidden) {
                this.loadDashboardData();
            }
        }, 300000); // 5 minutes
    },
    
    // Show loading state
    showLoading: function() {
        if (this.elements.container) {
            Loader.show(this.elements.container);
        }
    },
    
    // Hide loading state
    hideLoading: function() {
        if (this.elements.container) {
            Loader.hide(this.elements.container);
        }
    },
    
    // Show error message
    showError: function(message) {
        if (this.elements.container) {
            this.elements.container.innerHTML = `
                <div class="error-container">
                    <p>${message}</p>
                    <button onclick="Dashboard.loadDashboardData()" class="btn btn-primary">Try Again</button>
                </div>
            `;
        }
    }
};

// Initialize on page load if on dashboard page
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('dashboard.php')) {
        Dashboard.init();
    }
});