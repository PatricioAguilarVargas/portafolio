<?php

namespace App\Repository;

use App\Core\Database;
use App\Core\UuidGenerator;
use PDO;

class EducationRepository
{
    private $conn;

    public function __construct()
    {
        $database = new Database();
        $this->conn = $database->getConnection();
    }

    public function findAll()
    {
        $query = "SELECT * FROM education ORDER BY orden ASC, created_at DESC";
        $stmt = $this->conn->query($query);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function create($data)
    {
        $uuid = UuidGenerator::generate();
        $query = "INSERT INTO education (id, degree, school, year, description, orden) 
                  VALUES (:id, :degree, :school, :year, :description, :orden)";
        $stmt = $this->conn->prepare($query);
        $params = [
            ':id' => $uuid,
            ':degree' => $data['degree'],
            ':school' => $data['school'],
            ':year' => $data['year'],
            ':description' => $data['description'] ?? null,
            ':orden' => $data['orden'] ?? 0
        ];
        try {
            if ($stmt->execute($params)) {
                return $uuid;
            }
            error_log("EducationRepository: Execute returned false without exception. ErrorInfo: " . json_encode($stmt->errorInfo()));
            return false;
        } catch (\PDOException $e) {
            error_log("EducationRepository Error: " . $e->getMessage());
            return false;
        }
    }

    public function update($id, $data)
    {
        $query = "UPDATE education SET degree = :degree, school = :school, year = :year, 
                  description = :description, orden = :orden WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        $params = [
            ':id' => $id,
            ':degree' => $data['degree'],
            ':school' => $data['school'],
            ':year' => $data['year'],
            ':description' => $data['description'] ?? null,
            ':orden' => $data['orden'] ?? 0
        ];
        return $stmt->execute($params);
    }

    public function delete($id)
    {
        $stmt = $this->conn->prepare("DELETE FROM education WHERE id = :id");
        return $stmt->execute([':id' => $id]);
    }
}
