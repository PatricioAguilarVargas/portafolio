<?php

namespace App\Controller;

use App\Service\TechnologiesService;
use App\Service\AuthService;

class TechnologiesController extends BaseController
{
    private $technologiesService;

    public function __construct()
    {
        parent::__construct();
        $this->technologiesService = new TechnologiesService();
    }

    public function index()
    {
        echo json_encode($this->technologiesService->getAll());
    }

    public function create()
    {
        $this->authenticate();
        $data = $this->getRequestData();

        $id = $this->technologiesService->create((array) $data);
        if ($id) {
            echo json_encode(["message" => "Technology created", "id" => $id]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to create technology"]);
        }
    }

    public function update()
    {
        $this->authenticate();
        $data = $this->getRequestData();
        $id = $_GET['id'] ?? $data->id ?? null;

        if ($this->technologiesService->update($id, (array) $data)) {
            echo json_encode(["message" => "Technology updated"]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to update technology"]);
        }
    }

    public function delete()
    {
        $this->authenticate();
        $id = $_GET['id'] ?? null;
        if ($this->technologiesService->delete($id)) {
            echo json_encode(["message" => "Technology deleted"]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to delete technology"]);
        }
    }
}
