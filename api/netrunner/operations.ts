import apiClient from '../apiClient';

export const netrunnerOperations = {
  fetchNetRunnerProfile: async () => {
    const response = await apiClient.get('/api/netrunner/profile');
    return response.data;
  },
  applyAsNetRunner: async (payload: any) => {
    const response = await apiClient.post('/api/netrunner/apply', payload);
    return response.data;
  },
};
