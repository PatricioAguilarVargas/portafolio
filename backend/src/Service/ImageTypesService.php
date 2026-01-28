<?php

namespace App\Service;

use App\Repository\ImageTypesRepository;

class ImageTypesService
{
    private $repository;

    public function __construct()
    {
        $this->repository = new ImageTypesRepository();
    }

    public function findAll()
    {
        return $this->repository->findAll();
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
