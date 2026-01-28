<?php

namespace App\Repository;

use App\Core\Database;
use PDO;

class ProjectRepository
{
    private $conn;

    public function __construct()
    {
        $database = new Database();
        $this->conn = $database->getConnection();
    }

    public function findAll()
    {
        // Fetch Projects with joined Technologies as JSON and Trajectory Info
        $query = "SELECT p.id, p.title, p.description, p.image_url, p.project_url, p.github_url, p.orden, p.trajectory_id,
                  tr.company as trajectory_company,
                  (p.image_data IS NOT NULL AND LENGTH(p.image_data) > 0) as has_custom_image,
                  JSON_ARRAYAGG(JSON_OBJECT('id', t.id, 'name', t.name, 'image', t.image, 'description', t.description, 'type', t.type)) as technologies
                  FROM projects p
                  LEFT JOIN project_technologies pt ON p.id = pt.project_id
                  LEFT JOIN technologies t ON pt.technology_id = t.id
                  LEFT JOIN trajectory tr ON p.trajectory_id = tr.id
                  GROUP BY p.id
                  ORDER BY p.orden ASC, p.created_at DESC";
        $stmt = $this->conn->query($query);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function findById($id)
    {
        $query = "SELECT p.id, p.title, p.description, p.image_url, p.project_url, p.github_url, p.orden, p.trajectory_id,
                  tr.company as trajectory_company,
                  (p.image_data IS NOT NULL AND LENGTH(p.image_data) > 0) as has_custom_image,
                  JSON_ARRAYAGG(JSON_OBJECT('id', t.id, 'name', t.name, 'image', t.image, 'description', t.description, 'type', t.type)) as technologies
                  FROM projects p
                  LEFT JOIN project_technologies pt ON p.id = pt.project_id
                  LEFT JOIN technologies t ON pt.technology_id = t.id
                  LEFT JOIN trajectory tr ON p.trajectory_id = tr.id
                  WHERE p.id = :id
                  GROUP BY p.id";

        $stmt = $this->conn->prepare($query);
        $stmt->execute([':id' => $id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function create($data)
    {
        // UUID Generation
        $uuid = \App\Core\UuidGenerator::generate();

        $imageData = null;
        if (isset($data->image_file) && is_array($data->image_file)) {
            $imageData = file_get_contents($data->image_file['tmp_name']);
        }

        $query = "INSERT INTO projects (id, title, description, image_url, project_url, github_url, orden, image_data, trajectory_id) VALUES (:id, :title, :description, :image_url, :project_url, :github_url, :orden, :image_data, :trajectory_id)";
        $stmt = $this->conn->prepare($query);

        $params = [
            ':id' => $uuid,
            ':title' => $data->title,
            ':description' => $data->description,
            ':image_url' => $data->image_url ?? '',
            ':project_url' => $data->project_url ?? '',
            ':github_url' => $data->github_url ?? '',
            ':orden' => $data->orden ?? 0,
            ':image_data' => $imageData,
            ':trajectory_id' => $data->trajectory_id ?? null
        ];

        if ($stmt->execute($params)) {
            // Handle Technologies Pivot
            if (isset($data->technologies) && is_array($data->technologies)) {
                $pivotQuery = "INSERT INTO project_technologies (project_id, technology_id) VALUES (:project_id, :technology_id)";
                $pivotStmt = $this->conn->prepare($pivotQuery);
                foreach ($data->technologies as $techId) {
                    $pivotStmt->execute([
                        ':project_id' => $uuid,
                        ':technology_id' => $techId
                    ]);
                }
            }
            return $uuid;
        }
        return false;
    }

    public function update($id, $data)
    {
        $imageData = null;
        $imageQueryPart = "";
        if (isset($data->image_file) && is_array($data->image_file)) {
            $imageData = file_get_contents($data->image_file['tmp_name']);
            $imageQueryPart = ", image_data = :image_data";
        }

        $query = "UPDATE projects SET title = :title, description = :description, image_url = :image_url, project_url = :project_url, github_url = :github_url, orden = :orden, trajectory_id = :trajectory_id $imageQueryPart WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        $params = [
            ':id' => $id,
            ':title' => $data->title,
            ':description' => $data->description,
            ':image_url' => $data->image_url ?? '',
            ':project_url' => $data->project_url ?? '',
            ':github_url' => $data->github_url ?? '',
            ':orden' => $data->orden ?? 0,
            ':trajectory_id' => $data->trajectory_id ?? null
        ];

        if ($imageData !== null) {
            $params[':image_data'] = $imageData;
        }

        if ($stmt->execute($params)) {
            if (isset($data->technologies) && is_array($data->technologies)) {
                $deleteStmt = $this->conn->prepare("DELETE FROM project_technologies WHERE project_id = :project_id");
                $deleteStmt->execute([':project_id' => $id]);

                $pivotQuery = "INSERT INTO project_technologies (project_id, technology_id) VALUES (:project_id, :technology_id)";
                $pivotStmt = $this->conn->prepare($pivotQuery);
                foreach ($data->technologies as $techId) {
                    try {
                        $pivotStmt->execute([
                            ':project_id' => $id,
                            ':technology_id' => $techId
                        ]);
                    } catch (\Exception $e) {
                        // Ignore duplicate entry or constraint fail
                    }
                }
            }
            return true;
        }
        return false;
    }


    public function getImageData($id)
    {
        $stmt = $this->conn->prepare("SELECT image_data FROM projects WHERE id = :id");
        $stmt->execute([':id' => $id]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        return $result ? $result['image_data'] : null;
    }

    public function delete($id)
    {
        $stmt = $this->conn->prepare("DELETE FROM projects WHERE id = :id");
        return $stmt->execute([':id' => $id]);
    }
}
