import apiClient from './apiClient';

const REGISTRY_ENDPOINT = import.meta.env.VITE_ENDPOINT_SOCIAL_NETWORKS || '/socials/networks';
const SOCIALS_ENDPOINT = import.meta.env.VITE_ENDPOINT_SOCIAL_PROFILES || '/socials/profiles';

export const SocialService = {
    getNetworks: async () => {
        const response = await apiClient.get(REGISTRY_ENDPOINT);
        return response.data;
    },

    createNetwork: async (data) => {
        const response = await apiClient.post(REGISTRY_ENDPOINT, data);
        return response.data;
    },

    updateNetwork: async (id, data) => {
        const response = await apiClient.put(`${REGISTRY_ENDPOINT}?id=${id}`, data);
        return response.data;
    },

    deleteNetwork: async (id) => {
        const response = await apiClient.delete(`${REGISTRY_ENDPOINT}?id=${id}`);
        return response.data;
    },

    getProfiles: async () => {
        const response = await apiClient.get(SOCIALS_ENDPOINT);
        return response.data;
    },

    updateProfile: async (networkId, url) => {
        const response = await apiClient.post(SOCIALS_ENDPOINT, { network_id: networkId, url });
        return response.data;
    },

    deleteProfile: async (networkId) => {
        const response = await apiClient.delete(`${SOCIALS_ENDPOINT}?network_id=${networkId}`);
        return response.data;
    }
};
