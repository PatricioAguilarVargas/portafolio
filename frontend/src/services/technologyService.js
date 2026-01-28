import apiClient from './apiClient';

const TECH_ENDPOINT = import.meta.env.VITE_ENDPOINT_TECHNOLOGIES || '/technologies';

export const TechnologyService = {
    getAll: async (type = null) => {
        const url = type ? `${TECH_ENDPOINT}?type=${type}` : TECH_ENDPOINT;
        const response = await apiClient.get(url);
        return response.data;
    },

    create: async (data) => {
        const response = await apiClient.post(TECH_ENDPOINT, data);
        return response.data;
    },

    update: async (id, data) => {
        const response = await apiClient.put(`${TECH_ENDPOINT}?id=${id}`, data);
        return response.data;
    },

    delete: async (id) => {
        const response = await apiClient.delete(`${TECH_ENDPOINT}?id=${id}`);
        return response.data;
    }
};
