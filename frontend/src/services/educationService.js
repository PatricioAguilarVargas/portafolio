
import apiClient from './apiClient';

export const EducationService = {
  getAll: async () => {
    const response = await apiClient.get('/education');
    return response.data;
  },
  create: async (data) => {
    const response = await apiClient.post('/education', data);
    return response.data;
  },
  update: async (id, data) => {
    const response = await apiClient.put(`/education?id=${id}`, data);
    return response.data;
  },
  delete: async (id) => {
    const response = await apiClient.delete(`/education?id=${id}`);
    return response.data;
  }
};
