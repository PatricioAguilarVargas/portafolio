<?php

namespace App\Controller;

use App\Service\ImageTypesService;
use App\Service\AuthService;

class ImageTypesController extends BaseController
{
    private $imageTypesService;

    public function __construct()
    {
        parent::__construct();
        $this->imageTypesService = new ImageTypesService();
    }

    public function list()
    {
        echo json_encode($this->imageTypesService->findAll());
    }

    public function create()
    {
        $this->authenticate();
        $data = $this->getRequestData();

        // Service expects array internally in repo, casting for safety while keeping controller standard
        $id = $this->imageTypesService->create((array) $data);
        if ($id) {
            echo json_encode(["message" => "Image Type created", "id" => $id]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to create image type"]);
        }
    }

    public function update()
    {
        $this->authenticate();
        $data = $this->getRequestData();
        $id = $_GET['id'] ?? $data->id ?? null;

        if ($this->imageTypesService->update($id, (array) $data)) {
            echo json_encode(["message" => "Image Type updated"]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to update image type"]);
        }
    }

    public function delete()
    {
        $this->authenticate();
        $id = $_GET['id'] ?? null;
        if ($this->imageTypesService->delete($id)) {
            echo json_encode(["message" => "Image Type deleted"]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to delete image type"]);
        }
    }
}
