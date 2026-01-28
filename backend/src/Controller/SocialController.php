<?php

namespace App\Controller;

use App\Service\SocialService;
use App\Service\AuthService;

class SocialController extends BaseController
{
    private $socialService;

    public function __construct()
    {
        parent::__construct();
        $this->socialService = new SocialService();
    }

    // Social Networks (Platforms)
    public function listNetworks()
    {
        echo json_encode($this->socialService->getAllNetworks());
    }

    public function createNetwork()
    {
        $this->authenticate();
        $data = $this->getRequestData();

        $id = $this->socialService->createNetwork((array) $data);
        if ($id) {
            echo json_encode(["message" => "Network created", "id" => $id]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to create network"]);
        }
    }

    public function updateNetwork()
    {
        $this->authenticate();
        $data = $this->getRequestData();
        $id = $_GET['id'] ?? $data->id ?? null;

        if ($this->socialService->updateNetwork($id, (array) $data)) {
            echo json_encode(["message" => "Network updated"]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to update network"]);
        }
    }

    public function deleteNetwork()
    {
        $this->authenticate();
        $id = $_GET['id'] ?? null;
        if ($this->socialService->deleteNetwork($id)) {
            echo json_encode(["message" => "Network deleted"]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to delete network"]);
        }
    }

    // User Social Profiles (Assignments)
    public function listProfiles()
    {
        $user = $this->authenticate();
        echo json_encode($this->socialService->getUserProfiles($user['user_id']));
    }

    public function updateProfile()
    {
        $user = $this->authenticate();
        $data = $this->getRequestData();

        if ($this->socialService->updateUserProfile($user['user_id'], $data->network_id, $data->url)) {
            echo json_encode(["message" => "Profile updated"]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to update profile"]);
        }
    }

    public function deleteProfile()
    {
        $user = $this->authenticate();
        $networkId = $_GET['network_id'] ?? null;

        if ($this->socialService->removeUserProfile($user['user_id'], $networkId)) {
            echo json_encode(["message" => "Profile removed"]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to remove profile"]);
        }
    }
}
