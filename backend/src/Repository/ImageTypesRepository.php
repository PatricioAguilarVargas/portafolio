<?php

namespace App\Repository;

use App\Core\Database;
use PDO;

class ImageTypesRepository
{
    private $conn;

    public function __construct()
    {
        $database = new Database();
        $this->conn = $database->getConnection();
    }

    public function findAll()
    {
        $query = "SELECT * FROM image_types ORDER BY extension ASC";
        $stmt = $this->conn->query($query);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function create($data)
    {
        $uuid = \App\Core\UuidGenerator::generate();

        $query = "INSERT INTO image_types (id, mime_type, extension) VALUES (:id, :mime_type, :extension)";
        $stmt = $this->conn->prepare($query);
        $params = [
            ':id' => $uuid,
            ':mime_type' => $data['mime_type'],
            ':extension' => $data['extension']
        ];

        if ($stmt->execute($params)) {
            return $uuid;
        }
        return false;
    }

    public function update($id, $data)
    {
        $query = "UPDATE image_types SET mime_type = :mime_type, extension = :extension WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        $params = [
            ':id' => $id,
            ':mime_type' => $data['mime_type'],
            ':extension' => $data['extension']
        ];
        return $stmt->execute($params);
    }

    public function delete($id)
    {
        $stmt = $this->conn->prepare("DELETE FROM image_types WHERE id = :id");
        return $stmt->execute([':id' => $id]);
    }
}
