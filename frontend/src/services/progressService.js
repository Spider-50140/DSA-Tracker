import apiClient from './apiClient';

export const getUserProgress = async () => {
  return await apiClient.get('/progress/me');
};

export const updateProblemStatus = async (problemId, status) => {
  return await apiClient.put(`/progress/${problemId}`, { status });
};
