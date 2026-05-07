// Global initialization
document.addEventListener('DOMContentLoaded', () => {
    // Load navbar and footer
    loadNavbar();
    loadFooter();
    
    // Initialize user session display
    updateNavbarAuth();
    
    // Add any global event listeners
    console.log('SustainableSite initialized');
});

function loadNavbar() {
    const navbarContainer = document.getElementById('navbar-container');
    if (navbarContainer) {
        // Navbar is loaded dynamically via navbar.js
        renderNavbar();
    }
}

function loadFooter() {
    const footerContainer = document.getElementById('footer-container');
    if (footerContainer) {
        fetch('components/footer.html')
            .then(response => response.text())
            .then(html => {
                footerContainer.innerHTML = html;
            })
            .catch(error => console.error('Error loading footer:', error));
    }
}