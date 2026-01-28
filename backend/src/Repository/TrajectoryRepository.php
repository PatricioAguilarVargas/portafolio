<?php

namespace App\Repository;

use App\Core\Database;
use PDO;

class TrajectoryRepository
{
    private $conn;

    public function __construct()
    {
        $database = new Database();
        $this->conn = $database->getConnection();
    }

    public function findAll()
    {
        $query = "SELECT id, company, role, year, description, orden,
                  (logo_data IS NOT NULL AND LENGTH(logo_data) > 0) as has_logo
                  FROM trajectory
                  ORDER BY orden DESC, created_at DESC";
        $stmt = $this->conn->query($query);
        $trajectories = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Fetch items for all trajectories in one go
        $query = "SELECT trajectory_id, id, content, orden FROM trajectory_items ORDER BY trajectory_id, orden ASC";
        $stmt = $this->conn->query($query);
        $items = $stmt->fetchAll(PDO::FETCH_GROUP | PDO::FETCH_ASSOC);

        foreach ($trajectories as &$t) {
            $t['items'] = $items[$t['id']] ?? [];
        }

        return $trajectories;
    }

    public function create($data)
    {
        // UUID Generation
        $uuid = \App\Core\UuidGenerator::generate();

        $logoData = null;
        if (isset($data->image_file) && is_array($data->image_file)) {
            $logoData = file_get_contents($data->image_file['tmp_name']);
        }

        $query = "INSERT INTO trajectory (id, company, role, year, description, orden, logo_data) 
                  VALUES (:id, :company, :role, :year, :description, :orden, :logo_data)";
        $stmt = $this->conn->prepare($query);

        $params = [
            ':id' => $uuid,
            ':company' => $data->company,
            ':role' => $data->role,
            ':year' => $data->year,
            ':description' => $data->description ?? '',
            ':orden' => $data->orden ?? 0,
            ':logo_data' => $logoData
        ];

        if ($stmt->execute($params)) {
            $this->syncItems($uuid, $data->items ?? []);
            return $uuid;
        }
        return false;
    }

    public function update($id, $data)
    {
        $logoData = null;
        $logoQueryPart = "";

        if (isset($data->image_file) && is_array($data->image_file)) {
            $logoData = file_get_contents($data->image_file['tmp_name']);
            $logoQueryPart = ", logo_data = :logo_data";
        }

        $query = "UPDATE trajectory SET 
                  company = :company, 
                  role = :role, 
                  year = :year, 
                  description = :description, 
                  orden = :orden 
                  $logoQueryPart 
                  WHERE id = :id";

        $stmt = $this->conn->prepare($query);

        $params = [
            ':id' => $id,
            ':company' => $data->company,
            ':role' => $data->role,
            ':year' => $data->year,
            ':description' => $data->description ?? '',
            ':orden' => $data->orden ?? 0
        ];

        if ($logoData !== null) {
            $params[':logo_data'] = $logoData;
        }

        if ($stmt->execute($params)) {
            $this->syncItems($id, $data->items ?? []);
            return true;
        }
        return false;
    }

    private function syncItems($trajectoryId, $items)
    {
        // Delete existing items
        $stmt = $this->conn->prepare("DELETE FROM trajectory_items WHERE trajectory_id = :tid");
        $stmt->execute([':tid' => $trajectoryId]);

        if (empty($items))
            return;

        // Ensure $items is an array (might be decoded from JSON as objects)
        $items = is_string($items) ? json_decode($items) : $items;

        // Insert new items
        $query = "INSERT INTO trajectory_items (id, trajectory_id, content, orden) VALUES (:id, :tid, :content, :orden)";
        $stmt = $this->conn->prepare($query);

        foreach ($items as $index => $item) {
            $itemId = \App\Core\UuidGenerator::generate();
            $stmt->execute([
                ':id' => $itemId,
                ':tid' => $trajectoryId,
                ':content' => is_string($item) ? $item : ($item->content ?? ($item['content'] ?? '')),
                ':orden' => $index
            ]);
        }
    }

    public function getImageData($id)
    {
        $stmt = $this->conn->prepare("SELECT logo_data FROM trajectory WHERE id = :id");
        $stmt->execute([':id' => $id]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        return $result ? $result['logo_data'] : null;
    }

    public function delete($id)
    {
        $stmt = $this->conn->prepare("DELETE FROM trajectory WHERE id = :id");
        return $stmt->execute([':id' => $id]);
    }
}
