<?php

namespace App\Repository;

use App\Core\Database;
use PDO;

class SocialRepository
{
    private $conn;

    public function __construct()
    {
        $database = new Database();
        $this->conn = $database->getConnection();
    }

    // Platform (Network) CRUD
    public function findAllNetworks()
    {
        $query = "SELECT id, name, icon_class, base_url, orden, is_active FROM social_networks ORDER BY orden ASC, name ASC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function createNetwork($data)
    {
        $uuid = \App\Core\UuidGenerator::generate();

        $query = "INSERT INTO social_networks (id, name, icon_class, base_url, orden, is_active) 
                  VALUES (:id, :name, :icon_class, :base_url, :orden, :is_active)";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([
            ':id' => $uuid,
            ':name' => $data['name'],
            ':icon_class' => $data['icon_class'] ?? 'fas fa-link',
            ':base_url' => $data['base_url'] ?? null,
            ':orden' => $data['orden'] ?? 0,
            ':is_active' => $data['is_active'] ?? 1
        ]) ? $uuid : false;
    }

    public function updateNetwork($id, $data)
    {
        $query = "UPDATE social_networks 
                  SET name = :name, icon_class = :icon_class, base_url = :base_url, orden = :orden, is_active = :is_active 
                  WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([
            ':id' => $id,
            ':name' => $data['name'],
            ':icon_class' => $data['icon_class'],
            ':base_url' => $data['base_url'],
            ':orden' => $data['orden'],
            ':is_active' => $data['is_active']
        ]);
    }

    public function deleteNetwork($id)
    {
        $stmt = $this->conn->prepare("DELETE FROM social_networks WHERE id = :id");
        return $stmt->execute([':id' => $id]);
    }

    // User Profile CRUD
    public function findUserProfiles($userId)
    {
        $query = "
            SELECT 
                sn.id as network_id, 
                sn.name, 
                sn.icon_class, 
                usp.id as profile_id,
                usp.url,
                IF(usp.id IS NOT NULL, 1, 0) as is_assigned
            FROM social_networks sn
            LEFT JOIN user_social_profiles usp ON sn.id = usp.social_network_id AND usp.user_id = :user_id
            WHERE sn.is_active = 1
            ORDER BY sn.orden ASC
        ";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([':user_id' => $userId]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function updateUserProfile($userId, $networkId, $url)
    {
        $uuid = \App\Core\UuidGenerator::generate();

        $query = "INSERT INTO user_social_profiles (id, user_id, social_network_id, url, is_active) 
                  VALUES (:id, :user_id, :network_id, :url, 1)
                  ON DUPLICATE KEY UPDATE url = :url, is_active = 1";

        $stmt = $this->conn->prepare($query);
        return $stmt->execute([
            ':id' => $uuid,
            ':user_id' => $userId,
            ':network_id' => $networkId,
            ':url' => $url
        ]);
    }

    public function removeUserProfile($userId, $networkId)
    {
        $query = "DELETE FROM user_social_profiles WHERE user_id = :user_id AND social_network_id = :network_id";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([
            ':user_id' => $userId,
            ':network_id' => $networkId
        ]);
    }
}
