import apiClient from './apiClient';

export const ContactService = {
    send: async (data) => {
        // Ported from legacy: sends to /contact endpoint
        const response = await apiClient.post('/contact', data);
        return response.data;
    }
};
