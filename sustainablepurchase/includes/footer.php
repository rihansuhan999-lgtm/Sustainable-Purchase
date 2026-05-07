<?php
// includes/footer.php
?>
<footer style="background: var(--dark-color); color: var(--white); padding: 40px 0; margin-top: 60px;">
    <div class="container">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 30px;">
            <div>
                <h3>About Us</h3>
                <p>Helping consumers make sustainable choices for a better planet.</p>
            </div>
            <div>
                <h3>Quick Links</h3>
                <ul style="list-style: none;">
                    <li><a href="<?php echo BASE_URL; ?>/products.php" style="color: var(--white);">Products</a></li>
                    <li><a href="<?php echo BASE_URL; ?>/rewards.php" style="color: var(--white);">Rewards</a></li>
                    <li><a href="<?php echo BASE_URL; ?/learn.php" style="color: var(--white);">Learn</a></li>
                </ul>
            </div>
            <div>
                <h3>Contact</h3>
                <p>Email: info@sustainablefinder.com</p>
            </div>
        </div>
        <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #34495e;">
            <p>&copy; 2024 Sustainable Product Finder. All rights reserved.</p>
        </div>
    </div>
</footer>
</body>
</html>