<?php

namespace App\Service;

use App\Repository\SocialRepository;

class SocialService
{
    private $repository;

    public function __construct()
    {
        $this->repository = new SocialRepository();
    }

    public function getAllNetworks()
    {
        return $this->repository->findAllNetworks();
    }

    public function createNetwork($data)
    {
        return $this->repository->createNetwork($data);
    }

    public function updateNetwork($id, $data)
    {
        return $this->repository->updateNetwork($id, $data);
    }

    public function deleteNetwork($id)
    {
        return $this->repository->deleteNetwork($id);
    }

    public function getUserProfiles($userId)
    {
        return $this->repository->findUserProfiles($userId);
    }

    public function updateUserProfile($userId, $networkId, $url)
    {
        return $this->repository->updateUserProfile($userId, $networkId, $url);
    }

    public function removeUserProfile($userId, $networkId)
    {
        return $this->repository->removeUserProfile($userId, $networkId);
    }
}
