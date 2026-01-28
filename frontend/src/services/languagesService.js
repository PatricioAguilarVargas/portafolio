
import apiClient from './apiClient';

export const LanguagesService = {
    getAll: async () => {
        const response = await apiClient.get('/languages');
        return response.data;
    },
    create: async (data) => {
        const response = await apiClient.post('/languages', data);
        return response.data;
    },
    update: async (id, data) => {
        const response = await apiClient.put(`/languages?id=${id}`, data);
        return response.data;
    },
    delete: async (id) => {
        const response = await apiClient.delete(`/languages?id=${id}`);
        return response.data;
    }
};
