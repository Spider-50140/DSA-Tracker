import apiClient from './apiClient';

export const getSummary = async () => {
  return await apiClient.get('/analytics/summary');
};

export const getDifficultyBreakdown = async () => {
  return await apiClient.get('/analytics/difficulty');
};

export const getTopicProgress = async () => {
  return await apiClient.get('/analytics/topics');
};

export const getWeeklyTrend = async () => {
  return await apiClient.get('/analytics/weekly');
};

export const getRevisionList = async () => {
  return await apiClient.get('/analytics/revision');
};
