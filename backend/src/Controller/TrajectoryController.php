<?php

namespace App\Controller;

use App\Service\TrajectoryService;
use App\Service\AuthService;

class TrajectoryController extends BaseController
{
    private $trajectoryService;

    public function __construct()
    {
        parent::__construct();
        $this->trajectoryService = new TrajectoryService();
    }

    public function index()
    {
        $items = $this->trajectoryService->getAllItems();
        echo json_encode($items);
    }

    public function create()
    {
        $this->authenticate();
        $data = $this->getRequestData();

        try {
            $id = $this->trajectoryService->createItem($data);
            if ($id) {
                echo json_encode(["message" => "Trajectory item created", "id" => $id]);
            } else {
                http_response_code(500);
                echo json_encode(["message" => "Failed to create item"]);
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

        if ($this->trajectoryService->updateItem($id, $data)) {
            echo json_encode(["message" => "Trajectory item updated"]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Failed to update item"]);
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

        if ($this->trajectoryService->deleteItem($data->id)) {
            echo json_encode(["message" => "Item deleted"]);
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

            $imageData = $this->trajectoryService->getItemImage($id);

            if ($imageData) {
                // Clean output buffer to remove any accidental whitespace/text before binary data
                if (ob_get_length())
                    ob_clean();

                if (class_exists('finfo')) {
                    $finfo = new \finfo(FILEINFO_MIME_TYPE);
                    $mimeType = $finfo->buffer($imageData);
                    header("Content-Type: " . $mimeType);
                } else {
                    // Fallback or just assume jpeg/png if finfo is missing, 
                    // or better yet, error out so we know. 
                    // But for now, let's dump the error if it fails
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
