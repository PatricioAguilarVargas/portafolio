import apiClient from './apiClient';

export const AuthService = {
    login: async (username, password) => {
        const response = await apiClient.post(import.meta.env.VITE_ENDPOINT_LOGIN || '/auth/login', { username, password });
        return response.data;
    },

    checkAuth: async () => {
        const response = await apiClient.get(import.meta.env.VITE_ENDPOINT_CHECK_AUTH || '/auth/check');
        return response.data.authenticated;
    },

    forgotPassword: async (email) => {
        return await apiClient.post(import.meta.env.VITE_ENDPOINT_FORGOT_PASSWORD || '/auth/forgot-password', { email });
    },

    resetPassword: async (token, password) => {
        return await apiClient.post(import.meta.env.VITE_ENDPOINT_RESET_PASSWORD || '/auth/reset-password', { token, password });
    },

    validateResetToken: async (token) => {
        return await apiClient.post(import.meta.env.VITE_ENDPOINT_VALIDATE_TOKEN || '/auth/validate-reset-token', { token });
    }
};
