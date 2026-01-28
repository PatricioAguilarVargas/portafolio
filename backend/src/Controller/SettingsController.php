<?php

namespace App\Controller;

use App\Service\SettingsService;
use App\Service\AuthService;

class SettingsController extends BaseController
{
    private $settingsService;

    public function __construct()
    {
        parent::__construct();
        $this->settingsService = new SettingsService();
    }

    public function index()
    {
        $settings = $this->settingsService->getSettings();
        echo json_encode($settings);
    }

    public function update()
    {
        $this->authenticate();
        $data = $this->getRequestData();

        // Profile image upload logic moved to UserController


        // Service expects iterable, objects are iterable.
        if ($this->settingsService->updateSettings($data)) {
            echo json_encode(["message" => "Settings updated"]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to update settings"]);
        }
    }
}
