<?php

namespace App\Core;

use PDO;
use PDOException;

class Database
{
    private $host;
    private $db_name;
    private $username;
    private $password;
    public $conn;

    public function __construct()
    {
        $this->host = getenv('DB_HOST') ?: 'shared_db';
        $this->db_name = getenv('DB_DATABASE_NAME') ?: 'portfolio_db';
        $this->username = getenv('DB_USERNAME') ?: 'portfolio_user';
        $this->password = getenv('DB_PASSWORD') ?: 'secure_pass';
    }

    public function getConnection()
    {
        $this->conn = null;

        try {
            $this->conn = new PDO("mysql:host=" . $this->host . ";dbname=" . $this->db_name, $this->username, $this->password);
            $this->conn->exec("set names utf8");
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        } catch (PDOException $exception) {
            // In a real API, log this and return 500
            http_response_code(500);
            echo json_encode(["message" => "Connection error: " . $exception->getMessage()]);
            exit;
        }

        return $this->conn;
    }
}
