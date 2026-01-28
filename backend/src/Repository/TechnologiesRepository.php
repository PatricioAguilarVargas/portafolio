<?php

namespace App\Repository;

use App\Core\Database;
use PDO;

class TechnologiesRepository
{
    private $conn;

    public function __construct()
    {
        $database = new Database();
        $this->conn = $database->getConnection();
    }

    public function findAll()
    {
        $query = "SELECT * FROM technologies ORDER BY orden ASC, name ASC";
        $stmt = $this->conn->query($query);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Optional: Find by type
    public function findByType($type)
    {
        $query = "SELECT * FROM technologies WHERE type = :type ORDER BY orden ASC, name ASC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([':type' => $type]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function create($data)
    {
        // Generate UUID
        $uuid = \App\Core\UuidGenerator::generate();

        $query = "INSERT INTO technologies (id, name, type, orden, image, description) 
                  VALUES (:id, :name, :type, :orden, :image, :description)";
        $stmt = $this->conn->prepare($query);
        $params = [
            ':id' => $uuid,
            ':name' => $data['name'],
            ':type' => $data['type'] ?? 'HARD',
            ':orden' => $data['orden'] ?? 0,
            ':image' => $data['image'] ?? null,
            ':description' => $data['description'] ?? null
        ];

        if ($stmt->execute($params)) {
            return $uuid;
        }
        return false;
    }

    public function update($id, $data)
    {
        $query = "UPDATE technologies SET name = :name, type = :type, orden = :orden, image = :image, description = :description WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        $params = [
            ':id' => $id,
            ':name' => $data['name'],
            ':type' => $data['type'] ?? 'HARD',
            ':orden' => $data['orden'] ?? 0,
            ':image' => $data['image'] ?? null,
            ':description' => $data['description'] ?? null
        ];
        return $stmt->execute($params);
    }

    public function delete($id)
    {
        // Note: This might fail if there are foreign key constraints (project_technologies).
        // Ideally we should delete related project_technologies first or handle exception.
        $stmt = $this->conn->prepare("DELETE FROM technologies WHERE id = :id");
        return $stmt->execute([':id' => $id]);
    }
}
