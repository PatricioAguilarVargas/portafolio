<?php

namespace App\Controller;

use App\Service\LanguagesService;

class LanguagesController extends BaseController
{
    private $service;

    public function __construct()
    {
        parent::__construct();
        $this->service = new LanguagesService();
    }

    public function index()
    {
        $data = $this->service->getAll();
        echo json_encode($data);
    }

    public function create()
    {
        $this->authenticate();
        $data = (array) $this->getRequestData();

        if (empty($data['language']) || empty($data['proficiency'])) {
            http_response_code(400);
            echo json_encode(["message" => "Language and Proficiency are required"]);
            return;
        }

        $id = $this->service->create($data);
        if ($id) {
            http_response_code(201);
            echo json_encode(["message" => "Language created", "id" => $id]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to create language"]);
        }
    }

    public function update()
    {
        $this->authenticate();
        $data = (array) $this->getRequestData();

        if (!isset($_GET['id'])) {
            http_response_code(400);
            echo json_encode(["message" => "ID is required"]);
            return;
        }

        if ($this->service->update($_GET['id'], $data)) {
            echo json_encode(["message" => "Language updated"]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to update language"]);
        }
    }

    public function delete()
    {
        $this->authenticate();
        if (!isset($_GET['id'])) {
            http_response_code(400);
            echo json_encode(["message" => "ID is required"]);
            return;
        }

        if ($this->service->delete($_GET['id'])) {
            echo json_encode(["message" => "Language deleted"]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to delete language"]);
        }
    }
}
