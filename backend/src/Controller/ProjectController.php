<?php

namespace App\Controller;

use App\Service\ProjectService;
use App\Service\AuthService;

class ProjectController extends BaseController
{
    private $projectService;

    public function __construct()
    {
        parent::__construct();
        $this->projectService = new ProjectService();
    }

    public function index()
    {
        if (isset($_GET['id'])) {
            $project = $this->projectService->getProjectById($_GET['id']);
            if ($project) {
                echo json_encode($project);
            } else {
                http_response_code(404);
                echo json_encode(["message" => "Project not found"]);
            }
        } else {
            $projects = $this->projectService->getAllProjects();
            echo json_encode($projects);
        }
    }

    public function create()
    {
        $this->authenticate();
        $data = $this->getRequestData();

        try {
            $id = $this->projectService->createProject($data);
            if ($id) {
                echo json_encode(["message" => "Project created", "id" => $id]);
            } else {
                http_response_code(500);
                echo json_encode(["message" => "Failed to create project"]);
            }
        } catch (\Exception $e) {
            http_response_code(400);
            echo json_encode(["message" => $e->getMessage()]);
        }
    }

    public function update()
    {
        $this->authenticate();
        $data = $this->getRequestData();
        $id = $_GET['id'] ?? $data->id ?? null;

        if (!$id) {
            http_response_code(400);
            echo json_encode(["message" => "Missing ID"]);
            return;
        }

        if ($this->projectService->updateProject($id, $data)) {
            echo json_encode(["message" => "Project updated"]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to update project"]);
        }
    }

    public function delete()
    {
        $this->authenticate();
        $data = json_decode(file_get_contents("php://input"));

        if (!isset($data->id)) {
            http_response_code(400);
            echo json_encode(["message" => "Missing ID"]);
            return;
        }

        if ($this->projectService->deleteProject($data->id)) {
            echo json_encode(["message" => "Project deleted"]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to delete"]);
        }
    }

    public function getImage()
    {
        try {
            $id = $_GET['id'] ?? null;
            if (!$id) {
                http_response_code(404);
                return;
            }

            $imageData = $this->projectService->getProjectImage($id);

            if ($imageData) {
                // Clean output buffer to remove any accidental whitespace/text before binary data
                if (ob_get_length())
                    ob_clean();

                if (class_exists('finfo')) {
                    $finfo = new \finfo(FILEINFO_MIME_TYPE);
                    $mimeType = $finfo->buffer($imageData);
                    header("Content-Type: " . $mimeType);
                } else {
                    header("Content-Type: image/jpeg");
                }

                echo $imageData;
            } else {
                http_response_code(404);
            }
        } catch (\Exception $e) {
            http_response_code(500);
            echo json_encode(["message" => "Error retrieving image: " . $e->getMessage()]);
        } catch (\Error $e) {
            http_response_code(500);
            echo json_encode(["message" => "Fatal Error: " . $e->getMessage()]);
        }
    }
}
