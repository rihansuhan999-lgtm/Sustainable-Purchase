let allProducts = [];

// Load products
fetch('data/products.json')
    .then(response => response.json())
    .then(products => {
        allProducts = products;
        displayProducts(products);
    })
    .catch(error => console.error('Error loading products:', error));

function displayProducts(products) {
    const grid = document.getElementById('products-grid');
    if (!grid) return;
    
    grid.innerHTML = products.map(product => `
        <div class="product-card" onclick="window.location.href='product-detail.html?id=${product.id}'">
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/300'">
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">$${product.price}</div>
                <div class="product-eco-score score-${getEcoScoreClass(product.ecoScore)}">
                    🌱 Eco Score: ${product.ecoScore}
                </div>
            </div>
        </div>
    `).join('');
}

function getEcoScoreClass(score) {
    if (score >= 80) return 'high';
    if (score >= 50) return 'medium';
    return 'low';
}

// Filter and sort functionality
const categoryFilter = document.getElementById('category-filter');
const sortFilter = document.getElementById('sort-filter');

if (categoryFilter) {
    categoryFilter.addEventListener('change', filterAndSortProducts);
}

if (sortFilter) {
    sortFilter.addEventListener('change', filterAndSortProducts);
}

function filterAndSortProducts() {
    let filtered = [...allProducts];
    
    // Apply category filter
    const category = categoryFilter?.value;
    if (category && category !== 'all') {
        filtered = filtered.filter(p => p.category === category);
    }
    
    // Apply sorting
    const sort = sortFilter?.value;
    if (sort === 'eco-score') {
        filtered.sort((a, b) => b.ecoScore - a.ecoScore);
    } else if (sort === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
    }
    
    displayProducts(filtered);
}