/**
 * Rewards Module
 * @description Handles rewards listing, redemption, and points history
 */

const Rewards = {
    // State
    state: {
        rewards: [],
        userRewards: [],
        userPoints: 0,
        isLoading: false,
        selectedCategory: 'all'
    },
    
    // DOM Elements
    elements: {
        container: null,
        pointsDisplay: null,
        rewardsGrid: null,
        historyList: null,
        categoryFilter: null
    },
    
    // Initialize rewards module
    init: function() {
        this.cacheElements();
        this.bindEvents();
        this.loadRewards();
        this.loadUserData();
    },
    
    // Cache DOM elements
    cacheElements: function() {
        this.elements.container = document.querySelector('.rewards-container');
        this.elements.pointsDisplay = document.querySelector('.user-points');
        this.elements.rewardsGrid = document.querySelector('.rewards-grid');
        this.elements.historyList = document.querySelector('.rewards-history');
        this.elements.categoryFilter = document.querySelectorAll('.reward-category-filter');
    },
    
    // Bind event listeners
    bindEvents: function() {
        if (this.elements.categoryFilter) {
            this.elements.categoryFilter.forEach(filter => {
                filter.addEventListener('click', (e) => this.handleCategoryFilter(e));
            });
        }
    },
    
    // Load rewards from API
    loadRewards: async function() {
        this.showLoading();
        this.state.isLoading = true;
        
        try {
            const response = await API.rewards.getAll();
            if (response.success) {
                this.state.rewards = response.data;
                this.renderRewards();
            } else {
                this.showError('Failed to load rewards');
            }
        } catch (error) {
            console.error('Load rewards error:', error);
            this.showError('Network error. Please try again.');
        } finally {
            this.hideLoading();
            this.state.isLoading = false;
        }
    },
    
    // Load user data (points and redeemed rewards)
    loadUserData: async function() {
        if (!AuthGuard.isAuthenticated()) return;
        
        try {
            const response = await API.user.getPoints();
            if (response.success) {
                this.state.userPoints = response.data.points;
                this.updatePointsDisplay();
            }
            
            const historyResponse = await API.rewards.getHistory();
            if (historyResponse.success) {
                this.state.userRewards = historyResponse.data;
                this.renderHistory();
            }
        } catch (error) {
            console.error('Load user data error:', error);
        }
    },
    
    // Render rewards grid
    renderRewards: function() {
        if (!this.elements.rewardsGrid) return;
        
        if (this.state.rewards.length === 0) {
            this.elements.rewardsGrid.innerHTML = '<div class="no-rewards">No rewards available at this time.</div>';
            return;
        }
        
        const filteredRewards = this.filterRewards();
        
        const rewardsHTML = filteredRewards.map(reward => this.createRewardCard(reward)).join('');
        this.elements.rewardsGrid.innerHTML = rewardsHTML;
    },
    
    // Create reward card HTML
    createRewardCard: function(reward) {
        const canAfford = this.state.userPoints >= reward.points_required;
        const isRedeemed = this.state.userRewards.some(r => r.reward_id === reward.id);
        
        return `
            <div class="reward-card ${!canAfford ? 'disabled' : ''} ${isRedeemed ? 'redeemed' : ''}">
                <div class="reward-image">
                    <img src="${reward.image_url || '/assets/images/reward-placeholder.jpg'}" alt="${reward.name}">
                    <div class="reward-points">${reward.points_required} points</div>
                </div>
                <div class="reward-info">
                    <h3>${reward.name}</h3>
                    <p>${reward.description}</p>
                    ${isRedeemed ? 
                        '<div class="redeemed-badge">✓ Redeemed</div>' :
                        `<button onclick="Rewards.redeemReward(${reward.id})" 
                                class="btn ${canAfford ? 'btn-primary' : 'btn-disabled'}"
                                ${!canAfford ? 'disabled' : ''}>
                            ${canAfford ? 'Redeem Now' : `Need ${reward.points_required - this.state.userPoints} more points`}
                        </button>`
                    }
                </div>
            </div>
        `;
    },
    
    // Filter rewards by category
    filterRewards: function() {
        if (this.state.selectedCategory === 'all') {
            return this.state.rewards;
        }
        return this.state.rewards.filter(reward => reward.category === this.state.selectedCategory);
    },
    
    // Handle category filter
    handleCategoryFilter: function(e) {
        this.state.selectedCategory = e.target.dataset.category;
        
        // Update active class
        this.elements.categoryFilter.forEach(filter => {
            filter.classList.remove('active');
        });
        e.target.classList.add('active');
        
        this.renderRewards();
    },
    
    // Redeem reward
    redeemReward: async function(rewardId) {
        if (!AuthGuard.isAuthenticated()) {
            Toast.warning('Please login to redeem rewards');
            Modal.open({
                title: 'Login Required',
                content: 'You need to be logged in to redeem rewards.',
                buttons: [
                    { text: 'Login', action: () => window.location.href = '/sustainable-site/login.php' },
                    { text: 'Cancel', type: 'secondary' }
                ]
            });
            return;
        }
        
        const reward = this.state.rewards.find(r => r.id === rewardId);
        if (!reward) return;
        
        if (this.state.userPoints < reward.points_required) {
            Toast.error(`You need ${reward.points_required - this.state.userPoints} more points to redeem this reward`);
            return;
        }
        
        // Confirm redemption
        Modal.confirm(
            'Confirm Redemption',
            `Are you sure you want to redeem "${reward.name}" for ${reward.points_required} points?`,
            async () => {
                Loader.showButtonLoader(document.querySelector(`[onclick="Rewards.redeemReward(${rewardId})"]`));
                
                try {
                    const response = await API.rewards.redeem(rewardId);
                    if (response.success) {
                        this.state.userPoints -= reward.points_required;
                        this.updatePointsDisplay();
                        
                        // Add to redeemed list
                        this.state.userRewards.unshift({
                            reward_id: reward.id,
                            reward_name: reward.name,
                            points_spent: reward.points_required,
                            redeemed_at: new Date().toISOString()
                        });
                        
                        this.renderHistory();
                        this.renderRewards(); // Re-render to update button states
                        
                        Toast.success(`Successfully redeemed ${reward.name}!`);
                        
                        // Play confetti effect
                        this.showConfetti();
                    } else {
                        Toast.error(response.error || 'Failed to redeem reward');
                    }
                } catch (error) {
                    console.error('Redeem error:', error);
                    Toast.error('Network error. Please try again.');
                } finally {
                    Loader.hideButtonLoader(document.querySelector(`[onclick="Rewards.redeemReward(${rewardId})"]`));
                }
            }
        );
    },
    
    // Render redemption history
    renderHistory: function() {
        if (!this.elements.historyList) return;
        
        if (this.state.userRewards.length === 0) {
            this.elements.historyList.innerHTML = '<div class="no-history">No rewards redeemed yet.</div>';
            return;
        }
        
        const historyHTML = this.state.userRewards.map(reward => `
            <div class="history-item">
                <div class="history-info">
                    <h4>${reward.reward_name}</h4>
                    <div class="history-date">Redeemed: ${Helpers.formatDate(reward.redeemed_at, 'MMM DD, YYYY')}</div>
                </div>
                <div class="history-points">-${reward.points_spent} points</div>
            </div>
        `).join('');
        
        this.elements.historyList.innerHTML = historyHTML;
    },
    
    // Update points display
    updatePointsDisplay: function() {
        if (this.elements.pointsDisplay) {
            this.elements.pointsDisplay.textContent = Helpers.formatNumber(this.state.userPoints);
            
            // Add animation
            this.elements.pointsDisplay.classList.add('points-updated');
            setTimeout(() => {
                this.elements.pointsDisplay.classList.remove('points-updated');
            }, 500);
        }
        
        // Update navbar points if exists
        const navbarPoints = document.querySelector('.navbar-points');
        if (navbarPoints) {
            navbarPoints.textContent = Helpers.formatNumber(this.state.userPoints);
        }
    },
    
    // Show loading state
    showLoading: function() {
        if (this.elements.rewardsGrid) {
            this.elements.rewardsGrid.innerHTML = `
                <div class="skeleton-loader">
                    ${Array(6).fill().map(() => `
                        <div class="skeleton-card">
                            <div class="skeleton-image"></div>
                            <div class="skeleton-title"></div>
                            <div class="skeleton-text"></div>
                        </div>
                    `).join('')}
                </div>
            `;
        }
    },
    
    // Hide loading state
    hideLoading: function() {
        // Loading removed when rendering
    },
    
    // Show error message
    showError: function(message) {
        if (this.elements.rewardsGrid) {
            this.elements.rewardsGrid.innerHTML = `
                <div class="error-container">
                    <p>${message}</p>
                    <button onclick="Rewards.loadRewards()" class="btn btn-primary">Try Again</button>
                </div>
            `;
        }
    },
    
    // Show confetti effect on redemption
    showConfetti: function() {
        // Simple confetti effect
        const colors = ['#2ecc71', '#3498db', '#f39c12', '#e74c3c', '#9b59b6'];
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 2 + 's';
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 3000);
        }
        
        // Add confetti styles if not exists
        if (!document.querySelector('#confetti-styles')) {
            const styles = document.createElement('style');
            styles.id = 'confetti-styles';
            styles.textContent = `
                .confetti {
                    position: fixed;
                    width: 10px;
                    height: 10px;
                    top: -10px;
                    animation: confettiFall 3s linear forwards;
                    pointer-events: none;
                    z-index: 10000;
                }
                
                @keyframes confettiFall {
                    to {
                        transform: translateY(100vh) rotate(360deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(styles);
        }
    },
    
    // Get points tips
    getPointsTips: function() {
        const tips = [
            { action: 'Compare products', points: Constants.POINTS_RULES.COMPARE_PRODUCTS },
            { action: 'Daily login', points: Constants.POINTS_RULES.DAILY_LOGIN },
            { action: 'Write a product review', points: Constants.POINTS_RULES.WRITE_REVIEW },
            { action: 'Share a product', points: Constants.POINTS_RULES.SHARE_PRODUCT },
            { action: 'Refer a friend', points: Constants.POINTS_RULES.REFER_FRIEND },
            { action: 'Complete your profile', points: Constants.POINTS_RULES.COMPLETE_PROFILE }
        ];
        
        const tipsHTML = tips.map(tip => `
            <div class="tip-item">
                <span class="tip-action">${tip.action}</span>
                <span class="tip-points">+${tip.points} points</span>
            </div>
        `).join('');
        
        Modal.open({
            title: 'How to Earn Points',
            content: `<div class="points-tips">${tipsHTML}</div>`
        });
    }
};

// Initialize on page load if on rewards page
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('rewards.php')) {
        Rewards.init();
    }
});