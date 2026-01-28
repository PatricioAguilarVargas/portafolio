<?php

namespace App\Core;

class Router
{
    private $routes = [];

    public function add($method, $path, $handler)
    {
        $this->routes[] = [
            'method' => $method,
            'path' => $path,
            'handler' => $handler
        ];
    }

    public function dispatch()
    {
        $method = $_SERVER['REQUEST_METHOD'];
        $path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

        // Normalize slashes (handle potential // from redirects)
        $path = str_replace('//', '/', $path);

        // DEBUG: Uncomment the line below if routes are not matching to see what PHP sees
        // die(json_encode(["debug_path" => $path, "method" => $method]));

        // Remove trailing slash if not root
        if ($path !== '/' && substr($path, -1) === '/') {
            $path = rtrim($path, '/');
        }

        // Handle preflight OPTIONS
        if ($method === 'OPTIONS') {
            http_response_code(200);
            exit;
        }

        foreach ($this->routes as $route) {
            // Simple string match for this simplified version
            // In a full framework, we'd use regex for parameters
            if ($route['path'] === $path && $route['method'] === $method) {
                $handler = $route['handler'];
                $class = $handler[0];
                $func = $handler[1];

                $controller = new $class();
                $controller->$func();
                return;
            }
        }

        http_response_code(404);
        echo json_encode(["message" => "Not Found"]);
    }
}
