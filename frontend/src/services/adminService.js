import apiClient from './apiClient';

export const createTopic = async (data) => await apiClient.post('/admin/topics', data);
export const updateTopic = async (id, data) => await apiClient.patch(`/admin/topics/${id}`, data);
export const deleteTopic = async (id) => await apiClient.delete(`/admin/topics/${id}`);

export const createProblem = async (data) => await apiClient.post('/admin/problems', data);
export const updateProblem = async (id, data) => await apiClient.patch(`/admin/problems/${id}`, data);
export const deleteProblem = async (id) => await apiClient.delete(`/admin/problems/${id}`);

export const importJson = async (data) => await apiClient.post('/admin/import', data);
export const reorderProblems = async (data) => await apiClient.patch('/admin/reorder/problems', data);
