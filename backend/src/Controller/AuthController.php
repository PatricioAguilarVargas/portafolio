<?php

namespace App\Controller;

use App\Service\AuthService;

class AuthController extends BaseController
{
    public function __construct()
    {
        parent::__construct();
        // $this->authService is already initialized in parent
    }

    public function login()
    {
        $data = $this->getRequestData();

        if (!isset($data->username) || !isset($data->password)) {
            http_response_code(400);
            echo json_encode(["message" => "Missing credentials"]);
            return;
        }

        $result = $this->authService->login($data->username, $data->password);

        if ($result['success']) {
            echo json_encode($result);
        } else {
            http_response_code(401);
            echo json_encode($result);
        }
    }

    public function logout()
    {
        echo json_encode(["message" => "Logged out"]);
    }

    public function check()
    {
        // Custom check implementation, distinct from BaseController::authenticate
        // because it returns specific JSON structure for frontend bool check
        $headers = apache_request_headers();
        if (isset($headers['Authorization']) && preg_match('/Bearer\s(\S+)/', $headers['Authorization'], $matches)) {
            $user = $this->authService->validateToken($matches[1]);
            if ($user) {
                echo json_encode(["authenticated" => true, "username" => $user['username']]);
                return;
            }
        }

        http_response_code(401);
        echo json_encode(["authenticated" => false]);
    }

    public function forgotPassword()
    {
        $data = $this->getRequestData();
        if (!isset($data->email)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Email required']);
            return;
        }

        $result = $this->authService->requestPasswordReset($data->email);
        echo json_encode($result);
    }

    public function resetPassword()
    {
        $data = $this->getRequestData();
        if (!isset($data->token) || !isset($data->password)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Token and new password required']);
            return;
        }

        $result = $this->authService->resetPassword($data->token, $data->password);
        echo json_encode($result);
    }

    public function validateResetToken()
    {
        $data = $this->getRequestData();
        if (!isset($data->token)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Token required']);
            return;
        }

        $result = $this->authService->validateResetToken($data->token);
        echo json_encode($result);
    }
}
