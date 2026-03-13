import apiClient from './apiClient';

export const getTopics = async () => {
  return await apiClient.get('/topics');
};

export const getTopicProblems = async (topicId) => {
  return await apiClient.get(`/topics/${topicId}/problems`);
};
