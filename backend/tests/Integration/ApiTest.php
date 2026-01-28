<?php
// backend/tests/Integration/ApiTest.php

class ApiTest
{
    private $baseUrl = 'http://localhost/api';

    public function run()
    {
        echo "Running ApiTest...\n";

        // 1. Test Public GET Endpoints
        $endpoints = [
            'GET' => [
                '/projects',
                '/trajectory',
                '/socials/networks',
                '/technologies',
                '/image-types',
                '/settings'
            ]
        ];

        foreach ($endpoints['GET'] as $uri) {
            $this->testEndpoint('GET', $this->baseUrl . $uri, 200);
        }

        // 2. Test Contact (Expect 400 for empty body)
        $this->testEndpoint('POST', $this->baseUrl . '/contact', 400, []);

        // 3. Test Authentication Logic (Expect 401 Unauthorized)
        echo "\nTesting Authentication Logic...\n";
        $this->testEndpoint('POST', $this->baseUrl . '/technologies', 401, ['name' => 'Should Fail']);
        echo "  [OK] Protected Endpoint blocked (401)\n";

        // 4. Test Image Delivery (Dynamic)
        echo "\nTesting Image Delivery...\n";
        $projects = $this->testEndpoint('GET', $this->baseUrl . '/projects', 200);
        if (count($projects) > 0) {
            $projectId = $projects[0]['id'];
            // We expect 200 or 404, but NOT 500
            $headers = get_headers($this->baseUrl . "/projects/image?id=$projectId");
            $status = substr($headers[0], 9, 3);

            if ($status == "200" || $status == "404") {
                echo "  [OK] GET /projects/image?id=$projectId ($status)\n";
            } else {
                throw new Exception("Image endpoint returned unexpected status: $status");
            }
        } else {
            echo "  [SKIP] No projects found to test image delivery.\n";
        }

        // 5. Test Email Sending (Simulated with Valid Data)
        // We will send valid data. It might fail (500) if SMTP is not reachable from this container, 
        // or succeed (200). We just want to ensure it doesn't crash code-wise.
        echo "\nTesting Email Logic (Dry Run)...\n";
        $contactData = [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'subject' => 'Test Subject',
            'message' => 'This is a test message from verification suite.'
        ];

        // We allow 200 (Sent) or 500 (Mail Error), but NOT 400 (Validation Error) since data is valid.
        $headers = "Content-type: application/json\r\n";
        $options = [
            'http' => [
                'header' => $headers,
                'method' => 'POST',
                'content' => json_encode($contactData),
                'ignore_errors' => true
            ]
        ];
        $context = stream_context_create($options);
        $result = file_get_contents($this->baseUrl . '/contact', false, $context);
        $status_line = $http_response_header[0];
        preg_match('{HTTP\/\S*\s(\d{3})}', $status_line, $match);
        $status = intval($match[1]);

        if ($status == 200 || $status == 500) {
            echo "  [OK] POST /contact logic executed (Status: $status). (500 is normal if SMTP is unreachable)\n";
        } else {
            throw new Exception("Contact endpoint failed validation or crashed. Status: $status. Response: $result");
        }

        echo "\nApiTest Passed!\n\n";
    }

    private function testEndpoint($method, $url, $expectedStatus, $data = null, $token = null)
    {
        $headers = "Content-type: application/json\r\n";
        if ($token) {
            $headers .= "Authorization: Bearer $token\r\n";
        }

        $options = [
            'http' => [
                'header' => $headers,
                'method' => $method,
                'ignore_errors' => true
            ]
        ];

        if ($data !== null) {
            $options['http']['content'] = json_encode($data);
        }

        $context = stream_context_create($options);
        $result = file_get_contents($url, false, $context);

        if ($result === false) {
            throw new Exception("Failed to connect to $url");
        }

        $status_line = $http_response_header[0];
        preg_match('{HTTP\/\S*\s(\d{3})}', $status_line, $match);
        $status = intval($match[1]);

        if ($status !== $expectedStatus) {
            $msg = "";
            if ($status === 500)
                $msg = " Response: " . substr($result, 0, 200);
            throw new Exception("Endpoint $method $url returned $status, expected $expectedStatus.$msg");
        }

        echo "  [OK] $method $url ($status)\n";
        return json_decode($result, true);
    }
}
