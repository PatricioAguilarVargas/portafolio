<?php

namespace App\Service;

use App\Repository\TrajectoryRepository;

class TrajectoryService
{
    private $repository;

    public function __construct()
    {
        $this->repository = new TrajectoryRepository();
    }

    public function getAllItems()
    {
        return $this->repository->findAll();
    }

    public function createItem($data)
    {
        return $this->repository->create($data);
    }

    public function updateItem($id, $data)
    {
        return $this->repository->update($id, $data);
    }

    public function deleteItem($id)
    {
        return $this->repository->delete($id);
    }

    public function getItemImage($id)
    {
        return $this->repository->getImageData($id);
    }
}
