import apiClient from './apiClient';

export const login = async (credentials) => {
  return await apiClient.post('/auth/login', credentials);
};

export const register = async (userData) => {
  return await apiClient.post('/auth/register', userData);
};

export const logout = async () => {
  // Can just be skipped since it's local token deletion mostly, but server clears cookie if used.
  return await apiClient.post('/auth/logout');
};
