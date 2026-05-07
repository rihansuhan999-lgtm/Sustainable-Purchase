/**
 * Learn Module
 * @description Handles educational content, articles, and sustainability tips
 */

const Learn = {
    // State
    state: {
        articles: [],
        currentCategory: 'all',
        currentArticle: null,
        isLoading: false,
        searchKeyword: ''
    },
    
    // DOM Elements
    elements: {
        container: null,
        articlesGrid: null,
        categoryFilter: null,
        searchInput: null,
        featuredArticle: null,
        tipsList: null
    },
    
    // Initialize learn module
    init: function() {
        this.cacheElements();
        this.bindEvents();
        this.loadArticles();
        this.loadTips();
    },
    
    // Cache DOM elements
    cacheElements: function() {
        this.elements.container = document.querySelector('.learn-container');
        this.elements.articlesGrid = document.querySelector('.articles-grid');
        this.elements.categoryFilter = document.querySelectorAll('.category-filter');
        this.elements.searchInput = document.querySelector('.search-articles');
        this.elements.featuredArticle = document.querySelector('.featured-article');
        this.elements.tipsList = document.querySelector('.sustainability-tips');
    },
    
    // Bind event listeners
    bindEvents: function() {
        if (this.elements.categoryFilter) {
            this.elements.categoryFilter.forEach(filter => {
                filter.addEventListener('click', (e) => this.handleCategoryFilter(e));
            });
        }
        
        if (this.elements.searchInput) {
            this.elements.searchInput.addEventListener('input', Helpers.debounce((e) => {
                this.handleSearch(e.target.value);
            }, 300));
        }
    },
    
    // Load articles (could be from API or local data)
    loadArticles: async function() {
        this.showLoading();
        this.state.isLoading = true;
        
        // Sample educational data (in production, this would come from an API)
        const sampleArticles = [
            {
                id: 1,
                title: 'Understanding Carbon Footprint',
                category: 'climate',
                excerpt: 'Learn what carbon footprint means and how to reduce it through sustainable choices.',
                content: 'Full article content here...',
                image: '/assets/images/carbon-footprint.jpg',
                author: 'Dr. Sarah Green',
                date: '2024-01-15',
                readTime: 5,
                tags: ['carbon', 'climate', 'education']
            },
            {
                id: 2,
                title: 'The Truth About Fast Fashion',
                category: 'fashion',
                excerpt: 'Discover the environmental impact of fast fashion and sustainable alternatives.',
                image: '/assets/images/sustainable-fashion.jpg',
                                author: 'Maria Rodriguez',
                date: '2024-01-10',
                readTime: 7,
                tags: ['fashion', 'sustainability', 'ethics']
            },
            {
                id: 3,
                title: 'Zero Waste Living Guide',
                category: 'lifestyle',
                excerpt: 'Practical tips for reducing waste in your daily life and saving money.',
                image: '/assets/images/zero-waste.jpg',
                author: 'John Eco',
                date: '2024-01-05',
                readTime: 6,
                tags: ['waste', 'recycling', 'lifestyle']
            },
            {
                id: 4,
                title: 'Renewable Energy at Home',
                category: 'energy',
                excerpt: 'How to transition to renewable energy sources for your household.',
                image: '/assets/images/solar-energy.jpg',
                author: 'Lisa Chen',
                date: '2023-12-28',
                readTime: 8,
                tags: ['energy', 'solar', 'renewable']
            },
            {
                id: 5,
                title: 'Sustainable Food Choices',
                category: 'food',
                excerpt: 'Making eco-friendly food choices that benefit both you and the planet.',
                image: '/assets/images/sustainable-food.jpg',
                author: 'Dr. Michael Green',
                date: '2023-12-20',
                readTime: 6,
                tags: ['food', 'agriculture', 'diet']
            },
            {
                id: 6,
                title: 'Water Conservation Tips',
                category: 'water',
                excerpt: 'Simple ways to reduce water usage at home and in the garden.',
                image: '/assets/images/water-conservation.jpg',
                author: 'Emma Waters',
                date: '2023-12-15',
                readTime: 4,
                tags: ['water', 'conservation', 'home']
            }
        ];
        
        // Simulate API call
        setTimeout(() => {
            this.state.articles = sampleArticles;
            this.renderArticles();
            this.renderFeaturedArticle();
            this.hideLoading();
            this.state.isLoading = false;
        }, 500);
    },
    
    // Render articles grid
    renderArticles: function() {
        if (!this.elements.articlesGrid) return;
        
        let filteredArticles = this.filterArticles();
        
        if (this.state.searchKeyword) {
            filteredArticles = filteredArticles.filter(article => 
                article.title.toLowerCase().includes(this.state.searchKeyword.toLowerCase()) ||
                article.excerpt.toLowerCase().includes(this.state.searchKeyword.toLowerCase()) ||
                article.tags.some(tag => tag.includes(this.state.searchKeyword.toLowerCase()))
            );
        }
        
        if (filteredArticles.length === 0) {
            this.elements.articlesGrid.innerHTML = `
                <div class="no-articles">
                    <p>No articles found matching your criteria.</p>
                    <button onclick="Learn.resetFilters()" class="btn btn-primary">Reset Filters</button>
                </div>
            `;
            return;
        }
        
        const articlesHTML = filteredArticles.map(article => this.createArticleCard(article)).join('');
        this.elements.articlesGrid.innerHTML = articlesHTML;
    },
    
    // Create article card HTML
    createArticleCard: function(article) {
        return `
            <div class="article-card" data-article-id="${article.id}">
                <div class="article-image">
                    <img src="${article.image}" alt="${article.title}" loading="lazy">
                    <div class="article-category">${this.getCategoryLabel(article.category)}</div>
                </div>
                <div class="article-content">
                    <h3>${article.title}</h3>
                    <div class="article-meta">
                        <span class="article-date">${Helpers.formatDate(article.date, 'MMM DD, YYYY')}</span>
                        <span class="article-read-time">${article.readTime} min read</span>
                    </div>
                    <p class="article-excerpt">${article.excerpt}</p>
                    <div class="article-tags">
                        ${article.tags.map(tag => `<span class="tag">#${tag}</span>`).join('')}
                    </div>
                    <button onclick="Learn.openArticle(${article.id})" class="btn btn-primary btn-sm">Read More →</button>
                </div>
            </div>
        `;
    },
    
    // Render featured article
    renderFeaturedArticle: function() {
        if (!this.elements.featuredArticle || this.state.articles.length === 0) return;
        
        const featured = this.state.articles[0]; // First article as featured
        
        this.elements.featuredArticle.innerHTML = `
            <div class="featured-article-content">
                <div class="featured-badge">Featured Article</div>
                <h2>${featured.title}</h2>
                <p>${featured.excerpt}</p>
                <div class="article-meta">
                    <span>By ${featured.author}</span>
                    <span>${featured.readTime} min read</span>
                </div>
                <button onclick="Learn.openArticle(${featured.id})" class="btn btn-primary">Read Article</button>
            </div>
            <div class="featured-article-image">
                <img src="${featured.image}" alt="${featured.title}">
            </div>
        `;
    },
    
    // Load sustainability tips
    loadTips: function() {
        if (!this.elements.tipsList) return;
        
        const tips = [
            { tip: "Switch to LED bulbs - they use 75% less energy", points: 10, icon: "💡" },
            { tip: "Use reusable shopping bags instead of plastic", points: 5, icon: "🛍️" },
            { tip: "Take shorter showers to save water", points: 5, icon: "🚿" },
            { tip: "Compost food waste instead of throwing it away", points: 15, icon: "🌱" },
            { tip: "Buy local produce to reduce transport emissions", points: 10, icon: "🍎" },
            { tip: "Unplug electronics when not in use", points: 10, icon: "🔌" },
            { tip: "Use public transport or carpool", points: 20, icon: "🚌" },
            { tip: "Repair items instead of replacing them", points: 15, icon: "🔧" }
        ];
        
        // Rotate tips daily
        const today = new Date().getDate();
        const tipOfDay = tips[today % tips.length];
        
        this.elements.tipsList.innerHTML = `
            <div class="tip-of-day">
                <div class="tip-icon">${tipOfDay.icon}</div>
                <div class="tip-content">
                    <h4>Tip of the Day</h4>
                    <p>${tipOfDay.tip}</p>
                    <div class="tip-points">+${tipOfDay.points} points if you try this!</div>
                </div>
                <button onclick="Learn.logTipAction('${tipOfDay.tip}', ${tipOfDay.points})" class="btn btn-sm btn-success">
                    I Did This!
                </button>
            </div>
            <div class="more-tips">
                <h4>More Tips to Try</h4>
                <ul>
                    ${tips.slice(1, 5).map(tip => `
                        <li>
                            <span class="tip-icon-small">${tip.icon}</span>
                            <span class="tip-text">${tip.tip}</span>
                            <span class="tip-points-small">+${tip.points}</span>
                        </li>
                    `).join('')}
                </ul>
                <button onclick="Learn.showAllTips()" class="btn btn-link">View All Tips →</button>
            </div>
        `;
    },
    
    // Log tip action and award points
    logTipAction: async function(tip, points) {
        if (!AuthGuard.isAuthenticated()) {
            Toast.warning('Please login to earn points for sustainability actions');
            Modal.open({
                title: 'Login Required',
                content: 'Create an account to track your sustainable actions and earn rewards!',
                buttons: [
                    { text: 'Login', action: () => window.location.href = '/sustainable-site/login.php' },
                    { text: 'Register', action: () => window.location.href = '/sustainable-site/register.php' },
                    { text: 'Cancel', type: 'secondary' }
                ]
            });
            return;
        }
        
        try {
            const response = await API.user.addPoints(points, `Completed: ${tip}`);
            if (response.success) {
                Toast.success(`You earned ${points} points for your sustainable action!`);
                this.updateUserPoints(points);
                
                // Disable button
                const btn = event.target;
                btn.disabled = true;
                btn.textContent = '✓ Completed';
                btn.classList.remove('btn-success');
                btn.classList.add('btn-success-completed');
            }
        } catch (error) {
            console.error('Failed to award points:', error);
            Toast.error('Failed to record your action. Please try again.');
        }
    },
    
    // Update user points in UI
    updateUserPoints: function(pointsEarned) {
        const pointsDisplay = document.querySelector('.user-points');
        if (pointsDisplay) {
            const currentPoints = parseInt(pointsDisplay.textContent) || 0;
            pointsDisplay.textContent = currentPoints + pointsEarned;
            
            // Add animation
            pointsDisplay.classList.add('points-updated');
            setTimeout(() => pointsDisplay.classList.remove('points-updated'), 500);
        }
    },
    
    // Handle category filter
    handleCategoryFilter: function(e) {
        this.state.currentCategory = e.target.dataset.category;
        
        // Update active class
        this.elements.categoryFilter.forEach(filter => {
            filter.classList.remove('active');
        });
        e.target.classList.add('active');
        
        this.renderArticles();
    },
    
    // Handle search
    handleSearch: function(keyword) {
        this.state.searchKeyword = keyword;
        this.renderArticles();
    },
    
    // Filter articles by category
    filterArticles: function() {
        if (this.state.currentCategory === 'all') {
            return this.state.articles;
        }
        return this.state.articles.filter(article => article.category === this.state.currentCategory);
    },
    
    // Get category label
    getCategoryLabel: function(category) {
        const labels = {
            'climate': '🌍 Climate',
            'fashion': '👗 Fashion',
            'lifestyle': '🌱 Lifestyle',
            'energy': '⚡ Energy',
            'food': '🍽️ Food',
            'water': '💧 Water'
        };
        return labels[category] || category;
    },
    
    // Open full article in modal
    openArticle: function(articleId) {
        const article = this.state.articles.find(a => a.id === articleId);
        if (!article) return;
        
        this.state.currentArticle = article;
        
        Modal.open({
            title: article.title,
            content: `
                <div class="full-article">
                    <div class="article-header">
                        <img src="${article.image}" alt="${article.title}" class="article-header-image">
                        <div class="article-meta-large">
                            <span>By ${article.author}</span>
                            <span>${Helpers.formatDate(article.date, 'MMMM DD, YYYY')}</span>
                            <span>${article.readTime} min read</span>
                        </div>
                    </div>
                    <div class="article-body">
                        <p>${article.content || article.excerpt}</p>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
                        <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                        <div class="article-tips">
                            <h4>Key Takeaways</h4>
                            <ul>
                                <li>✓ Small changes make a big impact</li>
                                <li>✓ Every sustainable choice counts</li>
                                <li>✓ Start with one habit at a time</li>
                            </ul>
                        </div>
                    </div>
                    <div class="article-footer">
                        <div class="share-article">
                            <span>Share this article:</span>
                            <button onclick="Learn.shareArticle(${article.id})" class="btn btn-sm">📤 Share</button>
                        </div>
                        <div class="article-points">
                            <span>📚 Read this article to earn 5 points!</span>
                            <button onclick="Learn.earnPointsForReading(${article.id})" class="btn btn-sm btn-success">Claim Points</button>
                        </div>
                    </div>
                </div>
            `,
            size: 'large',
            onClose: () => {
                this.state.currentArticle = null;
            }
        });
    },
    
    // Share article
    shareArticle: function(articleId) {
        const article = this.state.articles.find(a => a.id === articleId);
        if (!article) return;
        
        const shareUrl = `${window.location.origin}/sustainable-site/learn.php?article=${articleId}`;
        const shareText = `Check out this article: ${article.title}`;
        
        Modal.open({
            title: 'Share Article',
            content: `
                <div class="share-options">
                    <div class="share-buttons">
                        <button onclick="window.open('https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}', '_blank')" class="share-btn facebook">Facebook</button>
                        <button onclick="window.open('https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}', '_blank')" class="share-btn twitter">Twitter</button>
                        <button onclick="window.open('https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(article.title)}', '_blank')" class="share-btn linkedin">LinkedIn</button>
                        <button onclick="window.open('https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}', '_blank')" class="share-btn whatsapp">WhatsApp</button>
                    </div>
                    <div class="share-link">
                        <input type="text" value="${shareUrl}" readonly id="shareLink">
                        <button onclick="Helpers.copyToClipboard(document.getElementById('shareLink').value)" class="btn btn-sm">Copy Link</button>
                    </div>
                </div>
            `
        });
    },
    
    // Earn points for reading article
    earnPointsForReading: async function(articleId) {
        if (!AuthGuard.isAuthenticated()) {
            Toast.warning('Please login to earn points');
            return;
        }
        
        // Check if already claimed
        const claimedKey = `article_read_${articleId}`;
        if (sessionStorage.getItem(claimedKey)) {
            Toast.info('You already claimed points for this article');
            return;
        }
        
        try {
            const response = await API.user.addPoints(5, `Read article: ${this.state.articles.find(a => a.id === articleId)?.title}`);
            if (response.success) {
                sessionStorage.setItem(claimedKey, 'true');
                Toast.success('You earned 5 points for reading!');
                this.updateUserPoints(5);
            }
        } catch (error) {
            console.error('Failed to award points:', error);
            Toast.error('Failed to claim points');
        }
    },
    
    // Show all tips
    showAllTips: function() {
        const allTips = [
            { tip: "Switch to LED bulbs - they use 75% less energy", points: 10, icon: "💡" },
            { tip: "Use reusable shopping bags instead of plastic", points: 5, icon: "🛍️" },
            { tip: "Take shorter showers to save water", points: 5, icon: "🚿" },
            { tip: "Compost food waste instead of throwing it away", points: 15, icon: "🌱" },
            { tip: "Buy local produce to reduce transport emissions", points: 10, icon: "🍎" },
            { tip: "Unplug electronics when not in use", points: 10, icon: "🔌" },
            { tip: "Use public transport or carpool", points: 20, icon: "🚌" },
            { tip: "Repair items instead of replacing them", points: 15, icon: "🔧" },
            { tip: "Plant a tree or start a garden", points: 30, icon: "🌳" },
            { tip: "Use a reusable water bottle", points: 5, icon: "💧" },
            { tip: "Say no to plastic straws", points: 5, icon: "🥤" },
            { tip: "Line-dry clothes instead of using dryer", points: 10, icon: "👕" }
        ];
        
        const tipsHTML = allTips.map(tip => `
            <div class="tip-item-full">
                <div class="tip-icon">${tip.icon}</div>
                <div class="tip-details">
                    <div class="tip-text">${tip.tip}</div>
                    <div class="tip-points">+${tip.points} points</div>
                </div>
                <button onclick="Learn.logTipAction('${tip.tip}', ${tip.points})" class="btn btn-sm btn-success">I Did This!</button>
            </div>
        `).join('');
        
        Modal.open({
            title: 'All Sustainability Tips',
            content: `<div class="all-tips-container">${tipsHTML}</div>`,
            size: 'large'
        });
    },
    
    // Reset filters
    resetFilters: function() {
        this.state.currentCategory = 'all';
        this.state.searchKeyword = '';
        
        if (this.elements.searchInput) {
            this.elements.searchInput.value = '';
        }
        
        this.elements.categoryFilter.forEach(filter => {
            filter.classList.remove('active');
            if (filter.dataset.category === 'all') {
                filter.classList.add('active');
            }
        });
        
        this.renderArticles();
    },
    
    // Subscribe to newsletter
    subscribeNewsletter: async function(email) {
        if (!email || !Validators.email(email)) {
            Toast.error('Please enter a valid email address');
            return false;
        }
        
        try {
            const response = await fetch('/sustainable-site/api/newsletter/subscribe.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });
            
            const data = await response.json();
            
            if (data.success) {
                Toast.success('Successfully subscribed to newsletter!');
                return true;
            } else {
                Toast.error(data.error || 'Subscription failed');
                return false;
            }
        } catch (error) {
            console.error('Newsletter error:', error);
            Toast.error('Network error. Please try again.');
            return false;
        }
    },
    
    // Show loading state
    showLoading: function() {
        if (this.elements.articlesGrid) {
            this.elements.articlesGrid.innerHTML = `
                <div class="skeleton-grid">
                    ${Array(6).fill().map(() => `
                        <div class="skeleton-article-card">
                            <div class="skeleton-image"></div>
                            <div class="skeleton-title"></div>
                            <div class="skeleton-text"></div>
                            <div class="skeleton-text short"></div>
                        </div>
                    `).join('')}
                </div>
            `;
        }
    },
    
    // Hide loading state
    hideLoading: function() {
        // Loading removed when rendering
    }
};

// Initialize on page load if on learn page
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('learn.php')) {
        Learn.init();
    }
});