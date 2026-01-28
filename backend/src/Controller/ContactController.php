<?php

namespace App\Controller;

use App\Service\MailService;

class ContactController extends BaseController
{
    public function __construct()
    {
        // Contact does not need Auth but needs Base for getRequestData
        parent::__construct();
    }

    public function send()
    {
        $data = $this->getRequestData();

        if (!isset($data->name) || !isset($data->email) || !isset($data->message) || empty($data->name) || empty($data->email) || empty($data->message)) {
            http_response_code(400);
            echo json_encode(['error' => 'All fields are required']);
            return;
        }

        $name = htmlspecialchars($data->name);
        $email = filter_var($data->email, FILTER_SANITIZE_EMAIL);
        $subject = $data->subject ?? 'No Subject';
        $message = htmlspecialchars($data->message);

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            http_response_code(400);
            echo json_encode(['error' => 'Invalid email address']);
            return;
        }

        $adminEmail = getenv('MAIL_DESTINATION') ?: 'admin@patricioaguilarv.cl';

        // 1. Send notification to Admin
        $notificationSuccess = MailService::send(
            $adminEmail,
            "Nuevo mensaje de contacto: $subject",
            "Has recibido un nuevo mensaje desde tu portafolio.<br><br>
             <strong>De:</strong> $name ($email)<br>
             <strong>Mensaje:</strong><br>$message",
            "Portfolio Contact",
            $email
        );

        // 2. Send confirmation to User
        $confirmationSuccess = MailService::send(
            $email,
            "Confirmación de contacto - Portafolio Patricio Aguilar",
            "Hola $name,<br><br>
             Gracias por ponerte en contacto conmigo. He recibido tu mensaje correctamente y responderé lo antes posible.<br><br>
             <strong>Tu mensaje:</strong><br>" . nl2br($message) . "<br><br>
             Saludos,<br>Patricio Aguilar",
            "Patricio Aguilar",
            $adminEmail
        );

        if ($notificationSuccess) {
            echo json_encode(['success' => 'Message sent successfully']);
        } else {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to send message']);
        }
    }
}
