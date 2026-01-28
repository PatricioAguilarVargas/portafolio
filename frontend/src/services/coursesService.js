
import apiClient from './apiClient';

export const CoursesService = {
    getAll: async () => {
        const response = await apiClient.get('/courses');
        return response.data;
    },
    create: async (data) => {
        const response = await apiClient.post('/courses', data);
        return response.data;
    },
    update: async (id, data) => {
        const response = await apiClient.put(`/courses?id=${id}`, data);
        return response.data;
    },
    delete: async (id) => {
        const response = await apiClient.delete(`/courses?id=${id}`);
        return response.data;
    }
};
