<?php
// config/config.php
session_start();

define('BASE_PATH', dirname(__DIR__));
define('BASE_URL', 'http://localhost/sustainablepurchase/');

// Error reporting
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Timezone
date_default_timezone_set('UTC');

// Include database
require_once __DIR__ . '/database.php';
?>