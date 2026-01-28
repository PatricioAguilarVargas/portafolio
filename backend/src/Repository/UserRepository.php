<?php

namespace App\Repository;

use App\Core\Database;
use PDO;

class UserRepository
{
    private $conn;

    public function __construct()
    {
        $database = new Database();
        $this->conn = $database->getConnection();
    }

    public function findByUsername($username)
    {
        $query = "SELECT id, username, password_hash, email, profile_image FROM users WHERE username = :username";
        $stmt = $this->conn->prepare($query);
        $stmt->execute(['username' => $username]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function findByEmail($email)
    {
        $query = "SELECT id, username, email, profile_image FROM users WHERE email = :email";
        $stmt = $this->conn->prepare($query);
        $stmt->execute(['email' => $email]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function setResetToken($userId, $token, $expiresAt)
    {
        $query = "UPDATE users SET reset_token = :token, reset_token_expires_at = :expires WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute(['token' => $token, 'expires' => $expiresAt, 'id' => $userId]);
    }

    public function findByResetToken($token)
    {
        $query = "SELECT id, username, email FROM users WHERE reset_token = :token AND reset_token_expires_at > NOW()";
        $stmt = $this->conn->prepare($query);
        $stmt->execute(['token' => $token]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function updatePassword($userId, $passwordHash)
    {
        $query = "UPDATE users SET password_hash = :hash, reset_token = NULL, reset_token_expires_at = NULL WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute(['hash' => $passwordHash, 'id' => $userId]);
    }

    public function updateProfileImage($userId, $imageData, $imageType)
    {
        $query = "UPDATE users SET profile_image = :image, profile_image_type = :type WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        $stmt->bindValue(':image', $imageData, PDO::PARAM_LOB);
        $stmt->bindValue(':type', $imageType);
        $stmt->bindValue(':id', $userId);
        return $stmt->execute();
    }

    public function findProfileImage($userId)
    {
        $query = "SELECT profile_image, profile_image_type FROM users WHERE id = :id";
        $stmt = $this->conn->prepare($query);
        $stmt->execute(['id' => $userId]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
}
