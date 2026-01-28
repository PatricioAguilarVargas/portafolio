import apiClient from './apiClient';

const SETTINGS_ENDPOINT = import.meta.env.VITE_ENDPOINT_SETTINGS || '/settings';
const SOCIALS_ENDPOINT = import.meta.env.VITE_ENDPOINT_SOCIAL_PROFILES || '/socials';

export const SettingService = {
    getAll: async () => {
        const response = await apiClient.get(SETTINGS_ENDPOINT);
        return response.data;
    },

    update: async (key, value) => {
        const payload = {};
        payload[key] = value;
        const response = await apiClient.post(SETTINGS_ENDPOINT, payload);
        return response.data;
    },

    getSocials: async () => {
        const response = await apiClient.get(SOCIALS_ENDPOINT);
        return response.data;
    },

    uploadImage: async (file) => {
        const formData = new FormData();
        formData.append('image', file);
        // New endpoint in UserController
        const response = await apiClient.post('/user/image', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    }
};
