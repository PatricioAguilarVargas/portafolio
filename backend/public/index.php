<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");
ini_set('display_errors', 0);
error_reporting(E_ALL);


require_once '../src/Core/Autoloader.php';
Autoloader::register();

use App\Core\Env;
Env::load(__DIR__ . '/../.env');

use App\Core\Router;

$router = new Router();

// Auth Routes
$router->add('POST', '/api/auth/login', ['App\Controller\AuthController', 'login']);
$router->add('POST', '/api/auth/logout', ['App\Controller\AuthController', 'logout']);
$router->add('GET', '/api/auth/check', ['App\Controller\AuthController', 'check']);
$router->add('POST', '/api/auth/forgot-password', ['App\Controller\AuthController', 'forgotPassword']);
$router->add('POST', '/api/auth/reset-password', ['App\Controller\AuthController', 'resetPassword']);
$router->add('POST', '/api/auth/validate-reset-token', ['App\Controller\AuthController', 'validateResetToken']);

// User Routes
$router->add('POST', '/api/user/image', ['App\Controller\UserController', 'updateProfileImage']);

// Project Routes
$router->add('GET', '/api/projects', ['App\Controller\ProjectController', 'index']);
$router->add('GET', '/api/projects/image', ['App\Controller\ProjectController', 'getImage']);
$router->add('POST', '/api/projects', ['App\Controller\ProjectController', 'create']);
$router->add('POST', '/api/projects/update', ['App\Controller\ProjectController', 'update']);
$router->add('PUT', '/api/projects', ['App\Controller\ProjectController', 'update']); // Keep for legacy/json support if needed
$router->add('DELETE', '/api/projects', ['App\Controller\ProjectController', 'delete']);

// Settings Routes
$router->add('GET', '/api/settings', ['App\Controller\SettingsController', 'index']);
$router->add('POST', '/api/settings', ['App\Controller\SettingsController', 'update']);

// Social Media Routes
$router->add('GET', '/api/socials/networks', ['App\Controller\SocialController', 'listNetworks']);
$router->add('POST', '/api/socials/networks', ['App\Controller\SocialController', 'createNetwork']);
$router->add('PUT', '/api/socials/networks', ['App\Controller\SocialController', 'updateNetwork']);
$router->add('DELETE', '/api/socials/networks', ['App\Controller\SocialController', 'deleteNetwork']);

$router->add('GET', '/api/socials/profiles', ['App\Controller\SocialController', 'listProfiles']);
$router->add('POST', '/api/socials/profiles', ['App\Controller\SocialController', 'updateProfile']);
$router->add('DELETE', '/api/socials/profiles', ['App\Controller\SocialController', 'deleteProfile']);

// Technologies Routes
$router->add('GET', '/api/technologies', ['App\Controller\TechnologiesController', 'index']);
$router->add('POST', '/api/technologies', ['App\Controller\TechnologiesController', 'create']);
$router->add('PUT', '/api/technologies', ['App\Controller\TechnologiesController', 'update']);
$router->add('DELETE', '/api/technologies', ['App\Controller\TechnologiesController', 'delete']);

// CV Routes (New)
// Education
$router->add('GET', '/api/education', ['App\Controller\EducationController', 'index']);
$router->add('POST', '/api/education', ['App\Controller\EducationController', 'create']);
$router->add('PUT', '/api/education', ['App\Controller\EducationController', 'update']);
$router->add('DELETE', '/api/education', ['App\Controller\EducationController', 'delete']);

// Courses
$router->add('GET', '/api/courses', ['App\Controller\CoursesController', 'index']);
$router->add('POST', '/api/courses', ['App\Controller\CoursesController', 'create']);
$router->add('PUT', '/api/courses', ['App\Controller\CoursesController', 'update']);
$router->add('DELETE', '/api/courses', ['App\Controller\CoursesController', 'delete']);

// Languages
$router->add('GET', '/api/languages', ['App\Controller\LanguagesController', 'index']);
$router->add('POST', '/api/languages', ['App\Controller\LanguagesController', 'create']);
$router->add('PUT', '/api/languages', ['App\Controller\LanguagesController', 'update']);
$router->add('DELETE', '/api/languages', ['App\Controller\LanguagesController', 'delete']);

// Image Types Routes
$router->add('GET', '/api/image-types', ['App\Controller\ImageTypesController', 'list']);
$router->add('POST', '/api/image-types', ['App\Controller\ImageTypesController', 'create']);
$router->add('PUT', '/api/image-types', ['App\Controller\ImageTypesController', 'update']);
$router->add('DELETE', '/api/image-types', ['App\Controller\ImageTypesController', 'delete']);

// Trajectory Routes
$router->add('GET', '/api/trajectory', ['App\Controller\TrajectoryController', 'index']);
$router->add('GET', '/api/trajectory/image', ['App\Controller\TrajectoryController', 'getImage']);
$router->add('POST', '/api/trajectory', ['App\Controller\TrajectoryController', 'create']);
$router->add('POST', '/api/trajectory/update', ['App\Controller\TrajectoryController', 'update']);
$router->add('DELETE', '/api/trajectory', ['App\Controller\TrajectoryController', 'delete']);

// Contact Route
$router->add('POST', '/api/contact', ['App\Controller\ContactController', 'send']);

$router->dispatch();
