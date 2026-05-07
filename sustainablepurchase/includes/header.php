<?php
// includes/header.php
require_once __DIR__ . '/../config/config.php';
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sustainable Product Finder</title>
    <link rel="stylesheet" href="<?php echo BASE_URL; ?>/css/reset.css">
    <link rel="stylesheet" href="<?php echo BASE_URL; ?>/css/global.css">
    <link rel="stylesheet" href="<?php echo BASE_URL; ?>/css/navbar.css">
    <link rel="stylesheet" href="<?php echo BASE_URL; ?>/css/footer.css">
    <?php
    if(isset($page_css)) {
        echo '<link rel="stylesheet" href="' . BASE_URL . '/css/pages/' . $page_css . '">';
    }
    ?>
</head>
<body>