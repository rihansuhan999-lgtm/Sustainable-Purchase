<?php
// routes/web.php
require_once __DIR__ . '/../config/config.php';

class Router {
    private $routes = [];
    
    public function add($route, $params = []) {
        $this->routes[$route] = $params;
    }
    
    public function dispatch($url) {
        $url = $this->removeQueryString($url);
        
        if (array_key_exists($url, $this->routes)) {
            $params = $this->routes[$url];
            $this->callAction($params);
        } else {
            $this->handleNotFound();
        }
    }
    
    private function removeQueryString($url) {
        if ($url != '') {
            $parts = explode('&', $url, 2);
            if (strpos($parts[0], '=') === false) {
                $url = $parts[0];
            } else {
                $url = '';
            }
        }
        return $url;
    }
    
    private function callAction($params) {
        $controller = $params['controller'];
        $action = $params['action'];
        
        require_once __DIR__ . '/../controllers/' . $controller . '.php';
        $controllerObj = new $controller();
        $controllerObj->$action();
    }
    
    private function handleNotFound() {
        header("HTTP/1.0 404 Not Found");
        require_once __DIR__ . '/../views/404.php';
        exit();
    }
}

// Define routes
$router = new Router();

// Public routes
$router->add('', ['controller' => 'ProductController', 'action' => 'index']);
$router->add('products', ['controller' => 'ProductController', 'action' => 'index']);
$router->add('product-detail', ['controller' => 'ProductController', 'action' => 'show']);
$router->add('compare', ['controller' => 'CompareController', 'action' => 'compare']);
$router->add('learn', ['controller' => 'PageController', 'action' => 'learn']);
$router->add('rewards', ['controller' => 'RewardController', 'action' => 'index']);
$router->add('about', ['controller' => 'PageController', 'action' => 'about']);
$router->add('contact', ['controller' => 'PageController', 'action' => 'contact']);

// Auth routes
$router->add('login', ['controller' => 'AuthController', 'action' => 'login']);
$router->add('register', ['controller' => 'AuthController', 'action' => 'register']);
$router->add('logout', ['controller' => 'AuthController', 'action' => 'logout']);

// Protected routes
$router->add('dashboard', ['controller' => 'DashboardController', 'action' => 'index']);
$router->add('profile', ['controller' => 'UserController', 'action' => 'profile']);

// API routes (for future AJAX)
$router->add('api/products', ['controller' => 'ApiController', 'action' => 'getProducts']);
$router->add('api/rewards', ['controller' => 'ApiController', 'action' => 'getRewards']);