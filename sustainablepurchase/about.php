<?php
// about.php
$page_css = 'about.css';
include __DIR__ . '/includes/header.php';
include __DIR__ . '/includes/navbar.php';
?>

<main class="container" style="margin: 40px auto;">
    <h1 style="text-align: center; margin-bottom: 40px;">About Sustainable Finder</h1>
    
    <div style="max-width: 800px; margin: 0 auto;">
        <div class="card" style="margin-bottom: 30px;">
            <div class="card-body">
                <h2>Our Mission</h2>
                <p>At Sustainable Finder, we believe that making eco-friendly choices should be easy and accessible for everyone. Our platform helps consumers discover, compare, and choose sustainable products that align with their values.</p>
            </div>
        </div>
        
        <div class="card" style="margin-bottom: 30px;">
            <div class="card-body">
                <h2>What We Do</h2>
                <p>We provide comprehensive information about product sustainability, including carbon footprint, water usage, and eco-certifications. Our scoring system helps you quickly identify the most environmentally friendly options.</p>
            </div>
        </div>
        
        <div class="card" style="margin-bottom: 30px;">
            <div class="card-body">
                <h2>Our Impact</h2>
                <div class="grid" style="grid-template-columns: repeat(3, 1fr); text-align: center;">
                    <div>
                        <h3 style="color: var(--primary-color);">10,000+</h3>
                        <p>Products Compared</p>
                    </div>
                    <div>
                        <h3 style="color: var(--primary-color);">5,000+</h3>
                        <p>Happy Users</p>
                    </div>
                    <div>
                        <h3 style="color: var(--primary-color);">100+</h3>
                        <p>Eco Brands</p>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="card">
            <div class="card-body">
                <h2>Get Involved</h2>
                <p>Join our community of conscious consumers. Create an account to track your sustainable choices, earn rewards, and make a real difference for our planet.</p>
                <div style="margin-top: 20px;">
                    <a href="<?php echo BASE_URL; ?>/register.php" class="btn btn-primary">Join Us Today</a>
                </div>
            </div>
        </div>
    </div>
</main>

<?php include __DIR__ . '/includes/footer.php'; ?>