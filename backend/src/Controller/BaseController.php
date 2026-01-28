<?php

namespace App\Controller;

use App\Service\AuthService;

class BaseController
{
    protected $authService;

    public function __construct()
    {
        $this->authService = new AuthService();
    }

    protected function authenticate()
    {
        $headers = apache_request_headers();
        $authHeader = null;

        if (isset($headers['Authorization'])) {
            $authHeader = $headers['Authorization'];
        } elseif (isset($_SERVER['HTTP_AUTHORIZATION'])) {
            $authHeader = $_SERVER['HTTP_AUTHORIZATION'];
        }

        if ($authHeader && preg_match('/Bearer\s(\S+)/', $authHeader, $matches)) {
            $user = $this->authService->validateToken($matches[1]);
            if ($user) {
                return $user;
            }
        }

        http_response_code(401);
        echo json_encode(["message" => "Unauthorized"]);
        exit;
    }

    protected function getRequestData()
    {
        $contentType = $_SERVER["CONTENT_TYPE"] ?? '';
        if (strpos($contentType, 'application/json') !== false) {
            return json_decode(file_get_contents("php://input"));
        }

        // Handle Multipart/Form-Data
        $data = (object) $_POST;

        // Handle File Upload
        if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
            $data->image_file = $_FILES['image'];
        }

        // Handle Array fields (e.g. technologies)
        // Check for any array fields in POST and add them to object
        foreach ($_POST as $key => $value) {
            if (is_array($value)) {
                $data->$key = $value;
            }
        }

        return $data;
    }
}
