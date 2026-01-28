<?php

namespace App\Controller;

use App\Service\CoursesService;

class CoursesController extends BaseController
{
    private $service;

    public function __construct()
    {
        parent::__construct();
        $this->service = new CoursesService();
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

        if (empty($data['name']) || empty($data['institution'])) {
            http_response_code(400);
            echo json_encode(["message" => "Name and Institution are required"]);
            return;
        }

        $id = $this->service->create($data);
        if ($id) {
            http_response_code(201);
            echo json_encode(["message" => "Course created", "id" => $id]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to create course"]);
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
            echo json_encode(["message" => "Course updated"]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to update course"]);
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
            echo json_encode(["message" => "Course deleted"]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to delete course"]);
        }
    }
}
