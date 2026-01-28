import apiClient from './apiClient';

const PROJECTS_ENDPOINT = import.meta.env.VITE_ENDPOINT_PROJECTS || '/projects';

export const ProjectService = {
    getAll: async () => {
        const response = await apiClient.get(PROJECTS_ENDPOINT);
        return response.data;
    },

    getById: async (id) => {
        const response = await apiClient.get(`${PROJECTS_ENDPOINT}?id=${id}`);
        return response.data;
    },

    create: async (formData) => {
        const response = await apiClient.post(PROJECTS_ENDPOINT, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    update: async (id, formData) => {
        const response = await apiClient.post(`${PROJECTS_ENDPOINT}/update?id=${id}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    delete: async (id) => {
        const response = await apiClient.delete(PROJECTS_ENDPOINT, {
            data: { id }
        });
        return response.data;
    }
};
