<?php
// backend/tests/bootstrap.php

// Define project root
define('PROJECT_ROOT', dirname(__DIR__));

// Require Autoloader
require_once PROJECT_ROOT . '/src/Core/Autoloader.php';
Autoloader::register();

// Load Env
use App\Core\Env;
// Check if .env exists relative to where this script is running. 
// Inside docker: /var/www/src/../.env might not be reachable if we are in /var/www/tests and root is not mapped.
// But we saw .env is used in public/index.php via '../.env'. 
// In Docker: 
// src -> /var/www/src
// public -> /var/www/html
// .env is mounted? Let's check docker-compose.
// env_file: - ./backend/.env  --> This sets ENV VARS in the shell, doesn't mount the file!
// AND volumes: - ./backend/public:/var/www/html, - ./backend/src:/var/www/src
// So .env file is NOT in /var/www check.
// However index.php says: Env::load(__DIR__ . '/../.env'); which means /var/www/.env
// But /var/www containing html and src... usually default workdir is /var/www/html.
// If .env is not mounted, Env::load will fail if it tries to read file.
// BUT `env_file` in docker-compose loads them into $_ENV/getenv().
// App\Core\Env likely checks getenv too or we might need to rely on docker env vars.

// Let's assume the Autoloader works.
