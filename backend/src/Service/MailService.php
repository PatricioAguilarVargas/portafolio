<?php

namespace App\Service;

class MailService
{
    public static function send($to, $subject, $message, $fromName, $fromEmail)
    {
        $host = getenv('SMTP_HOST') ?: '';
        $port = getenv('SMTP_PORT') ?: 465;
        $user = getenv('SMTP_USER') ?: '';
        $pass = getenv('SMTP_PASS') ?: '';

        // Support multiple recipients split by commas
        $recipients = array_map('trim', explode(',', $to));

        if (!$host || !$user || !$pass) {
            error_log("SMTP credentials not fully set in environment (Host: $host, User: $user)");
            return false;
        }

        try {
            $context = stream_context_create([
                'ssl' => [
                    'verify_peer' => false,
                    'verify_peer_name' => false,
                    'allow_self_signed' => true
                ]
            ]);

            $socket = stream_socket_client("ssl://$host:$port", $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $context);
            if (!$socket) {
                error_log("SMTP Connection Error: $errstr ($errno) to ssl://$host:$port");
                return false;
            }

            self::getResponse($socket); // 220

            fwrite($socket, "EHLO " . ($_SERVER['SERVER_NAME'] ?: 'localhost') . "\r\n");
            self::getResponse($socket); // 250

            fwrite($socket, "AUTH LOGIN\r\n");
            self::getResponse($socket); // 334

            fwrite($socket, base64_encode($user) . "\r\n");
            self::getResponse($socket); // 334

            fwrite($socket, base64_encode($pass) . "\r\n");
            self::getResponse($socket); // 235

            fwrite($socket, "MAIL FROM: <$user>\r\n");
            self::getResponse($socket); // 250

            foreach ($recipients as $recipient) {
                fwrite($socket, "RCPT TO: <$recipient>\r\n");
                self::getResponse($socket); // 250
            }

            fwrite($socket, "DATA\r\n");
            self::getResponse($socket); // 354

            $headers = [
                "From: $fromName <$user>",
                "Reply-To: $fromEmail",
                "To: " . implode(', ', $recipients),
                "Subject: $subject",
                "MIME-Version: 1.0",
                "Content-Type: text/html; charset=UTF-8",
                "Date: " . date("r")
            ];

            $body = "
                <h3>New message from your portfolio</h3>
                <p><strong>Name:</strong> $fromName</p>
                <p><strong>Email:</strong> $fromEmail</p>
                <p><strong>Message:</strong><br>" . nl2br($message) . "</p>
            ";

            fwrite($socket, implode("\r\n", $headers) . "\r\n\r\n" . $body . "\r\n.\r\n");
            self::getResponse($socket); // 250

            fwrite($socket, "QUIT\r\n");
            fclose($socket);

            return true;
        } catch (\Exception $e) {
            error_log("SMTP Exception: " . $e->getMessage());
            return false;
        }
    }

    private static function getResponse($socket)
    {
        $response = "";
        while ($str = fgets($socket, 515)) {
            $response .= $str;
            if (substr($str, 3, 1) == " ")
                break;
        }
        if (substr($response, 0, 1) >= '4') {
            throw new \Exception("SMTP Error: " . $response);
        }
        return $response;
    }
}
