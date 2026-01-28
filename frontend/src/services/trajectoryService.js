import apiClient from './apiClient';

const TRAJECTORY_ENDPOINT = import.meta.env.VITE_ENDPOINT_TRAJECTORY || '/trajectory';

export const TrajectoryService = {
    getAll: async () => {
        const response = await apiClient.get(TRAJECTORY_ENDPOINT);
        return response.data;
    },

    create: async (data) => {
        const response = await apiClient.post(TRAJECTORY_ENDPOINT, data);
        return response.data;
    },

    update: async (id, data) => {
        const response = await apiClient.post(`${TRAJECTORY_ENDPOINT}/update?id=${id}`, data);
        return response.data;
    },

    delete: async (id) => {
        const response = await apiClient.delete(TRAJECTORY_ENDPOINT, {
            data: { id }
        });
        return response.data;
    }
};
