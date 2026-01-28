<?php

namespace App\Repository;

use App\Core\Database;
use App\Core\UuidGenerator;
use PDO;

class LanguagesRepository
{
    private $conn;

    public function __construct()
    {
        $database = new Database();
        $this->conn = $database->getConnection();
    }

    public function findAll()
    {
        $query = "SELECT * FROM languages ORDER BY orden ASC, created_at DESC";
        $stmt = $this->conn->query($query);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function create($data)
    {
        $uuid = UuidGenerator::generate();
        $query = "INSERT INTO languages (id, language, proficiency, orden) 
                  VALUES (:id, :language, :proficiency, :orden)";
        $stmt = $this->conn->prepare($query);
        $params = [
            ':id' => $uuid,
            ':language' => $data['language'],
            ':proficiency' => $data['proficiency'],
            ':orden' => $data['orden'] ?? 0
        ];
        try {
            if ($stmt->execute($params)) {
                return $uuid;
            }
            error_log("LanguagesRepository: Execute returned false. Error: " . json_encode($stmt->errorInfo()));
            return false;
        } catch (\PDOException $e) {
            error_log("LanguagesRepository Exception: " . $e->getMessage());
            return false;
        }
    }

    public function update($id, $data)
    {
        $query = "UPDATE languages SET language = :language, proficiency = :proficiency, orden = :orden WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        $params = [
            ':id' => $id,
            ':language' => $data['language'],
            ':proficiency' => $data['proficiency'],
            ':orden' => $data['orden'] ?? 0
        ];
        return $stmt->execute($params);
    }

    public function delete($id)
    {
        $stmt = $this->conn->prepare("DELETE FROM languages WHERE id = :id");
        return $stmt->execute([':id' => $id]);
    }
}
