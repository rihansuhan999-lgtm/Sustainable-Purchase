<?php
// contact.php
require_once __DIR__ . '/config/session.php';

if($_SERVER['REQUEST_METHOD'] == 'POST') {
    // Process contact form
    $name = $_POST['name'] ?? '';
    $email = $_POST['email'] ?? '';
    $message = $_POST['message'] ?? '';
    
    // Here you would typically send an email or save to database
    Session::setFlash('success', 'Thank you for your message. We\'ll get back to you soon!');
    header("Location: " . BASE_URL . "/contact.php");
    exit();
}

$page_css = 'contact.css';
include __DIR__ . '/includes/header.php';
include __DIR__ . '/includes/navbar.php';
?>

<main class="container" style="margin: 40px auto;">
    <h1 style="text-align: center; margin-bottom: 40px;">Contact Us</h1>
    
    <div style="max-width: 600px; margin: 0 auto;">
        <?php if($flash = Session::getFlash('success')): ?>
            <div class="alert alert-success"><?php echo htmlspecialchars($flash); ?></div>
        <?php endif; ?>
        
        <div class="card">
            <div class="card-body">
                <form method="POST" action="">
                    <div class="form-group">
                        <label for="name">Full Name</label>
                        <input type="text" id="name" name="name" class="form-control" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="email">Email Address</label>
                        <input type="email" id="email" name="email" class="form-control" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="message">Message</label>
                        <textarea id="message" name="message" rows="5" class="form-control" required></textarea>
                    </div>
                    
                    <button type="submit" class="btn btn-primary">Send Message</button>
                </form>
            </div>
        </div>
        
        <div style="margin-top: 30px; text-align: center;">
            <h3>Other Ways to Reach Us</h3>
            <p>📧 Email: info@sustainablefinder.com</p>
            <p>📞 Phone: (555) 123-4567</p>
            <p>📍 Address: 123 Green Street, Eco City, EC 12345</p>
        </div>
    </div>
</main>

<?php include __DIR__ . '/includes/footer.php'; ?>