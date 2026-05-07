<?php
// controllers/PageController.php
class PageController {
    
    public function learn() {
        $page_css = 'learn.css';
        include __DIR__ . '/../includes/header.php';
        include __DIR__ . '/../includes/navbar.php';
        include __DIR__ . '/../views/learn.php';
        include __DIR__ . '/../includes/footer.php';
    }
    
    public function about() {
        $page_css = 'about.css';
        include __DIR__ . '/../includes/header.php';
        include __DIR__ . '/../includes/navbar.php';
        include __DIR__ . '/../views/about.php';
        include __DIR__ . '/../includes/footer.php';
    }
    
    public function contact() {
        if($_SERVER['REQUEST_METHOD'] == 'POST') {
            $this->processContact();
        }
        
        $page_css = 'contact.css';
        include __DIR__ . '/../includes/header.php';
        include __DIR__ . '/../includes/navbar.php';
        include __DIR__ . '/../views/contact.php';
        include __DIR__ . '/../includes/footer.php';
    }
    
    private function processContact() {
        $name = $_POST['name'] ?? '';
        $email = $_POST['email'] ?? '';
        $message = $_POST['message'] ?? '';
        
        // Here you would typically send an email
        // For now, just show success message
        
        $_SESSION['flash']['success'] = 'Thank you for contacting us. We\'ll get back to you soon!';
        header("Location: " . BASE_URL . "/contact.php");
        exit();
    }
}