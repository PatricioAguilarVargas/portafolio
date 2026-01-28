<?php

namespace App\Controller;

use App\Repository\UserRepository;
use App\Service\SettingsService; // We might need this if there's shared logic, or just use Repo directly

class UserController extends BaseController
{
    private $userRepository;

    public function __construct()
    {
        parent::__construct();
        $this->userRepository = new UserRepository();
    }

    public function updateProfileImage()
    {
        $user = $this->authenticate(); // User must be logged in



        // JWT payload has 'user_id', not 'id'
        $userId = $user['user_id'] ?? null;

        if (!$userId) {
            http_response_code(400);
            echo json_encode(["message" => "Invalid user session"]);
            return;
        }



        // Check for file upload
        if (!isset($_FILES['image']) || $_FILES['image']['error'] !== UPLOAD_ERR_OK) {
            http_response_code(400);
            echo json_encode(["message" => "No image file uploaded or upload error"]);
            return;
        }

        $file = $_FILES['image'];

        // Validate MIME type
        $allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
        $finfo = new \finfo(FILEINFO_MIME_TYPE);
        $mimeType = $finfo->file($file['tmp_name']);

        if (!in_array($mimeType, $allowedTypes)) {
            http_response_code(400);
            echo json_encode(["message" => "Invalid file type. Allowed: JPG, PNG, GIF, WEBP"]);
            return;
        }

        // Read file content
        $content = file_get_contents($file['tmp_name']);
        if ($content === false) {
            http_response_code(500);
            echo json_encode(["message" => "Failed to read file content"]);
            return;
        }

        // --- RESIZE LOGIC START ---
        // Load image from string
        $sourceImage = @imagecreatefromstring($content);
        if ($sourceImage) {
            $width = imagesx($sourceImage);
            $height = imagesy($sourceImage);
            $maxDim = 500; // Max width or height

            if ($width > $maxDim || $height > $maxDim) {
                // Calculate new dimensions
                if ($width > $height) {
                    $newWidth = $maxDim;
                    $newHeight = (int) ($height * ($maxDim / $width));
                } else {
                    $newHeight = $maxDim;
                    $newWidth = (int) ($width * ($maxDim / $height));
                }

                // Create new image
                $newImage = imagecreatetruecolor($newWidth, $newHeight);

                // Preserve transparency for PNG/GIF
                if ($mimeType == 'image/png' || $mimeType == 'image/gif') {
                    imagecolortransparent($newImage, imagecolorallocatealpha($newImage, 0, 0, 0, 127));
                    imagealphablending($newImage, false);
                    imagesavealpha($newImage, true);
                }

                // Resize
                imagecopyresampled($newImage, $sourceImage, 0, 0, 0, 0, $newWidth, $newHeight, $width, $height);

                // Capture output to variable
                ob_start();
                if ($mimeType == 'image/png') {
                    imagepng($newImage);
                } elseif ($mimeType == 'image/gif') {
                    imagegif($newImage);
                } else {
                    imagejpeg($newImage, null, 85); // 85% quality for JPEG
                }
                $content = ob_get_clean();

                // Cleanup
                imagedestroy($sourceImage);
                imagedestroy($newImage);

                file_put_contents('/tmp/debug_image.log', "Image resized to $newWidth x $newHeight. New size: " . strlen($content) . " bytes.\n", FILE_APPEND);
            }
        }
        // --- RESIZE LOGIC END ---

        // Encode to Base64 for response
        $base64 = 'data:' . $mimeType . ';base64,' . base64_encode($content);



        // Update database with RAW CONTENT and MIME TYPE
        $result = $this->userRepository->updateProfileImage($userId, $content, $mimeType);



        if ($result) {

            echo json_encode(["message" => "Profile image updated", "image_url" => $base64]);

        } else {

            http_response_code(500);
            echo json_encode(["message" => "Failed to update database"]);
        }
    }
}
