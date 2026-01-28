<?php

namespace App\Repository;

use App\Core\Database;
use App\Core\UuidGenerator;
use PDO;

class CoursesRepository
{
    private $conn;

    public function __construct()
    {
        $database = new Database();
        $this->conn = $database->getConnection();
    }

    public function findAll()
    {
        $query = "SELECT * FROM courses ORDER BY orden ASC, created_at DESC";
        $stmt = $this->conn->query($query);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function create($data)
    {
        $uuid = UuidGenerator::generate();
        $query = "INSERT INTO courses (id, name, institution, year, description, orden) 
                  VALUES (:id, :name, :institution, :year, :description, :orden)";
        $stmt = $this->conn->prepare($query);
        $params = [
            ':id' => $uuid,
            ':name' => $data['name'],
            ':institution' => $data['institution'],
            ':year' => $data['year'],
            ':description' => $data['description'] ?? null,
            ':orden' => $data['orden'] ?? 0
        ];
        try {
            if ($stmt->execute($params)) {
                return $uuid;
            }
            error_log("CoursesRepository: Execute returned false without exception. ErrorInfo: " . json_encode($stmt->errorInfo()));
            return false;
        } catch (\PDOException $e) {
            error_log("CoursesRepository Error: " . $e->getMessage());
            return false;
        }
    }

    public function update($id, $data)
    {
        $query = "UPDATE courses SET name = :name, institution = :institution, year = :year, 
                  description = :description, orden = :orden WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        $params = [
            ':id' => $id,
            ':name' => $data['name'],
            ':institution' => $data['institution'],
            ':year' => $data['year'],
            ':description' => $data['description'] ?? null,
            ':orden' => $data['orden'] ?? 0
        ];
        return $stmt->execute($params);
    }

    public function delete($id)
    {
        $stmt = $this->conn->prepare("DELETE FROM courses WHERE id = :id");
        return $stmt->execute([':id' => $id]);
    }
}
