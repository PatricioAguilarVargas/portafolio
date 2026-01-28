<?php

namespace App\Service;

use App\Repository\ProjectRepository;

class ProjectService
{
    private $projectRepository;

    public function __construct()
    {
        $this->projectRepository = new ProjectRepository();
    }

    public function getAllProjects()
    {
        $projects = $this->projectRepository->findAll();
        foreach ($projects as &$project) {
            if (isset($project['technologies']) && is_string($project['technologies'])) {
                $project['technologies'] = json_decode($project['technologies'], true);
            }
        }
        return $projects;
    }

    public function getProjectById($id)
    {
        $project = $this->projectRepository->findById($id);
        if ($project && isset($project['technologies']) && is_string($project['technologies'])) {
            $project['technologies'] = json_decode($project['technologies'], true);
        }
        return $project;
    }

    public function createProject($data)
    {
        if (!isset($data->title) || !isset($data->description)) {
            throw new \Exception("Missing required fields");
        }
        return $this->projectRepository->create($data);
    }

    public function updateProject($id, $data)
    {
        return $this->projectRepository->update($id, $data);
    }

    public function deleteProject($id)
    {
        return $this->projectRepository->delete($id);
    }

    public function getProjectImage($id)
    {
        return $this->projectRepository->getImageData($id);
    }
}
