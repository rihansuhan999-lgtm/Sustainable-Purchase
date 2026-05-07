function renderNavbar() {
    const navbarContainer = document.getElementById('navbar-container');
    if (!navbarContainer) return;
    
    const isAuthenticated = isLoggedIn();
    const currentUser = getCurrentUser();
    
    const authButtons = isAuthenticated ? `
        <span>Welcome, ${currentUser?.name || 'User'}!</span>
        <a href="dashboard.html">Dashboard</a>
        <a href="#" onclick="logout(); return false;">Logout</a>
    ` : `
        <a href="login.html">Login</a>
        <a href="register.html">Register</a>
    `;
    
    navbarContainer.innerHTML = `
        <nav class="navbar">
            <div class="navbar-container">
                <div class="navbar-brand">
                    <a href="index.html">🌱 SustainableSite</a>
                </div>
                <div class="navbar-toggle" onclick="toggleNavbar()">☰</div>
                <div class="navbar-menu">
                    <a href="index.html">Home</a>
                    <a href="products.html">Products</a>
                    <a href="compare.html">Compare</a>
                    <a href="learn.html">Learn</a>
                    <a href="rewards.html">Rewards</a>
                    <a href="about.html">About</a>
                    <a href="contact.html">Contact</a>
                    ${authButtons}
                </div>
            </div>
        </nav>
    `;
}

function updateNavbarAuth() {
    renderNavbar();
}

function toggleNavbar() {
    const menu = document.querySelector('.navbar-menu');
    if (menu) {
        menu.classList.toggle('active');
    }
}

// Make logout available globally
window.logout = logout;