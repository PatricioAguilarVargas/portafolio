<?php

namespace App\Service;

use App\Repository\SettingsRepository;

class SettingsService
{
    private $repository;

    public function __construct()
    {
        $this->repository = new SettingsRepository();
    }

    public function getSettings()
    {
        $settings = $this->repository->getAll();
        $settings['socials'] = $this->repository->getSocials();

        // Fetch User Profile Image using UserRepository
        $userRepo = new \App\Repository\UserRepository();
        // Assuming 'admin' is the primary user for the portfolio
        $user = $userRepo->findByUsername('admin');

        // Always include profile_image key, even if null
        $settings['profile_image'] = null;

        if ($user) {
            $imageData = $userRepo->findProfileImage($user['id']);
            if ($imageData && !empty($imageData['profile_image'])) {
                $settings['profile_image'] = 'data:' . ($imageData['profile_image_type'] ?? 'image/png') . ';base64,' . base64_encode($imageData['profile_image']);
            }
        }

        return $settings;
    }

    public function updateSettings($data)
    {
        foreach ($data as $key => $value) {
            if ($key === 'socials' && is_array($value)) {
                foreach ($value as $social) {
                    if (isset($social['network_id']) && isset($social['url'])) {
                        $this->repository->updateSocial($social['network_id'], $social['url']);
                    }
                }
            } else {
                $this->repository->update($key, $value);
            }
        }
        return true;
    }

}
