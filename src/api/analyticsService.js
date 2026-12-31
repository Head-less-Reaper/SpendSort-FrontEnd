import apiClient from './client.js';

export const analyticsService = {
  async getSummary(params = {}) {
    const res = await apiClient.get('/analytics/summary', { params });
    return res.data?.data || null;
  },

  async getCategoryBreakdown(params = {}) {
    const res = await apiClient.get('/analytics/categories', { params });
    return res.data?.data || [];
  },

  async getTrends(params = {}) {
    const res = await apiClient.get('/analytics/trends', { params });
    return res.data?.data || [];
  },
};

export default analyticsService;

