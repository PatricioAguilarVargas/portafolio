import apiClient from './apiClient';

const IMAGE_TYPES_ENDPOINT = import.meta.env.VITE_ENDPOINT_IMAGE_TYPES || '/image-types';

export const ImageTypeService = {
    getAll: async () => {
        const response = await apiClient.get(IMAGE_TYPES_ENDPOINT);
        return response.data;
    },

    create: async (data) => {
        const response = await apiClient.post(IMAGE_TYPES_ENDPOINT, data);
        return response.data;
    },

    update: async (id, data) => {
        const response = await apiClient.put(`${IMAGE_TYPES_ENDPOINT}?id=${id}`, data);
        return response.data;
    },

    delete: async (id) => {
        const response = await apiClient.delete(`${IMAGE_TYPES_ENDPOINT}?id=${id}`);
        return response.data;
    }
};
