<?php

namespace App\Service;

use App\Repository\UserRepository;

class AuthService
{
    private $userRepository;
    private $secret_key;
    private $algorithm;

    private $issuer;
    private $expiration;

    public function __construct()
    {
        $this->userRepository = new \App\Repository\UserRepository();
        $this->secret_key = getenv('JWT_SECRET') ?: 'default_secret_fallback';
        $this->issuer = getenv('JWT_ISSUER') ?: 'localhost';
        $this->expiration = getenv('JWT_EXPIRATION') ?: 86400;
        $this->algorithm = getenv('JWT_ALGO') ?: 'HS256';
    }

    public function login($username, $password)
    {
        $user = $this->userRepository->findByUsername($username);

        if ($user && password_verify($password, $user['password_hash'])) {
            $token = $this->generateToken($user);
            return [
                "success" => true,
                "message" => "Login successful",
                "token" => $token,
                "user" => ["id" => $user['id'], "username" => $user['username']]
            ];
        }

        return ["success" => false, "message" => "Invalid credentials"];
    }

    public function generateToken($user)
    {
        $payload = [
            'iat' => time(),
            'iss' => $this->issuer,
            'exp' => time() + $this->expiration,
            'user_id' => $user['id'],
            'username' => $user['username']
        ];
        return $this->encodeJwt($payload);
    }

    public function validateToken($token)
    {
        return $this->decodeJwt($token);
    }

    private function encodeJwt($payload)
    {
        $header = json_encode(['typ' => 'JWT', 'alg' => $this->algorithm]);
        $payload = json_encode($payload);

        $base64UrlHeader = $this->base64UrlEncode($header);
        $base64UrlPayload = $this->base64UrlEncode($payload);

        $signature = hash_hmac('sha256', $base64UrlHeader . "." . $base64UrlPayload, $this->secret_key, true);
        $base64UrlSignature = $this->base64UrlEncode($signature);

        return $base64UrlHeader . "." . $base64UrlPayload . "." . $base64UrlSignature;
    }

    private function decodeJwt($jwt)
    {
        $tokenParts = explode('.', $jwt);
        if (count($tokenParts) != 3) {
            return null;
        }

        $header = base64_decode($tokenParts[0]);
        $payload = base64_decode($tokenParts[1]);
        $signature_provided = $tokenParts[2];

        $base64UrlHeader = $this->base64UrlEncode($header);
        $base64UrlPayload = $this->base64UrlEncode($payload);
        $signature = hash_hmac('sha256', $base64UrlHeader . "." . $base64UrlPayload, $this->secret_key, true);
        $base64UrlSignature = $this->base64UrlEncode($signature);

        if ($base64UrlSignature === $signature_provided) {
            return json_decode($payload, true);
        }
        return null;
    }

    public function requestPasswordReset($email)
    {
        $user = $this->userRepository->findByEmail($email);
        if (!$user) {
            return ['success' => false, 'message' => 'Si el correo existe, se enviarán las instrucciones.']; // Mensaje genérico por seguridad
        }

        $token = bin2hex(random_bytes(32));
        $expiresAt = date('Y-m-d H:i:s', time() + 3600); // 1 hora de validez

        if ($this->userRepository->setResetToken($user['id'], $token, $expiresAt)) {
            $frontendUrl = getenv('FRONTEND_URL') ?: 'http://localhost:8084';
            $resetLink = $frontendUrl . "/reset-password?token=" . $token;

            $subject = "Recuperar Contraseña - Portafolio";
            $message = "
                <h2>Recuperación de Contraseña</h2>
                <p>Hola,</p>
                <p>Has solicitado restablecer tu contraseña. Haz clic en el siguiente enlace para continuar:</p>
                <p><a href='$resetLink' style='background-color: #4CAF50; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;'>Restablecer Contraseña</a></p>
                <p>Este enlace expirará en 1 hora.</p>
                <p>Si no solicitaste esto, puedes ignorar este correo.</p>
            ";

            $fromEmail = getenv('SMTP_USER');
            $fromName = "Portafolio Admin";

            if (\App\Service\MailService::send($email, $subject, $message, $fromName, $fromEmail)) {
                return ['success' => true, 'message' => 'Se han enviado las instrucciones a tu correo.'];
            }
            return ['success' => false, 'message' => 'Error al enviar el correo de recuperación.'];
        }
        return ['success' => false, 'message' => 'Error interno al procesar la solicitud.'];
    }

    public function resetPassword($token, $newPassword)
    {
        if (!$this->validateStrongPassword($newPassword)) {
            return ['success' => false, 'message' => 'La contraseña no cumple con los requisitos de seguridad.'];
        }

        $user = $this->userRepository->findByResetToken($token);
        if (!$user) {
            return ['success' => false, 'message' => 'El enlace es inválido o ha expirado.'];
        }

        $hash = password_hash($newPassword, PASSWORD_DEFAULT);
        if ($this->userRepository->updatePassword($user['id'], $hash)) {
            return ['success' => true, 'message' => 'Contraseña actualizada correctamente.'];
        }

        return ['success' => false, 'message' => 'Error al actualizar la contraseña.'];
    }

    private function validateStrongPassword($password)
    {
        // Al menos 8 caracteres, una mayúscula, una minúscula, un número y un carácter especial
        $uppercase = preg_match('@[A-Z]@', $password);
        $lowercase = preg_match('@[a-z]@', $password);
        $number = preg_match('@[0-9]@', $password);
        $specialChars = preg_match('@[^\w]@', $password);

        if (!$uppercase || !$lowercase || !$number || !$specialChars || strlen($password) < 8) {
            return false;
        }
        return true;
    }

    public function validateResetToken($token)
    {
        $user = $this->userRepository->findByResetToken($token);
        if ($user) {
            return ['success' => true, 'message' => 'Token válido.'];
        }
        return ['success' => false, 'message' => 'El enlace es inválido o ha expirado.'];
    }

    private function base64UrlEncode($data)
    {
        return str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($data));
    }
}
