<?php

namespace App\Service;

use App\Repository\TechnologiesRepository;

class TechnologiesService
{
    private $repository;

    public function __construct()
    {
        $this->repository = new TechnologiesRepository();
    }

    public function getAll()
    {
        return $this->repository->findAll();
    }

    public function getByType($type)
    {
        return $this->repository->findByType($type);
    }

    public function create($data)
    {
        return $this->repository->create($data);
    }

    public function update($id, $data)
    {
        return $this->repository->update($id, $data);
    }

    public function delete($id)
    {
        return $this->repository->delete($id);
    }
}
