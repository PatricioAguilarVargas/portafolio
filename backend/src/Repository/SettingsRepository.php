<?php

namespace App\Repository;

use App\Core\Database;
use App\Core\UuidGenerator;
use PDO;

class SettingsRepository
{
    private $conn;

    public function __construct()
    {
        $database = new Database();
        $this->conn = $database->getConnection();
    }

    public function getAll()
    {
        $query = "SELECT setting_key, setting_value FROM settings ORDER BY orden ASC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();

        $results = $stmt->fetchAll(PDO::FETCH_ASSOC);
        $settings = [];
        foreach ($results as $row) {
            $settings[$row['setting_key']] = $row['setting_value'];
        }
        return $settings;
    }

    public function update($key, $value)
    {
        $id = UuidGenerator::generate();
        $query = "INSERT INTO settings (id, setting_key, setting_value) 
                  VALUES (:id, :key, :value) 
                  ON DUPLICATE KEY UPDATE setting_value = :value";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute(['id' => $id, 'key' => $key, 'value' => $value]);
    }

    public function getSocials()
    {
        // Fetch all social networks joined with the user's profiles
        // We assume for now it's for the single admin user
        $query = "
            SELECT 
                sn.id as network_id, 
                sn.name, 
                sn.icon_class, 
                usp.url,
                IF(usp.url IS NOT NULL AND usp.url != '', 1, 0) as is_active
            FROM social_networks sn
            LEFT JOIN user_social_profiles usp ON sn.id = usp.social_network_id
            ORDER BY sn.orden ASC, sn.name ASC
        ";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function updateSocial($networkId, $url)
    {
        // If URL is empty, we mark it as inactive and clear the URL
        $isActive = (!empty($url)) ? 1 : 0;

        // We use INSERT ... ON DUPLICATE KEY UPDATE to handle both cases
        // We need the admin user ID. From previous research it is '61b31b2d-e203-42e4-af5d-42aba9a43d55'
        $adminId = '61b31b2d-e203-42e4-af5d-42aba9a43d55';
        $uuid = UuidGenerator::generate();

        $query = "INSERT INTO user_social_profiles (id, user_id, social_network_id, url, is_active) 
                  VALUES (:id, :user_id, :network_id, :url, :is_active)
                  ON DUPLICATE KEY UPDATE url = :url, is_active = :is_active";

        $stmt = $this->conn->prepare($query);
        return $stmt->execute([
            'id' => $uuid,
            'user_id' => $adminId,
            'network_id' => $networkId,
            'url' => $url,
            'is_active' => $isActive
        ]);
    }
}
