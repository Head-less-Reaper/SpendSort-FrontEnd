import apiClient from './client.js';

export const budgetService = {
  async getAll(params = {}) {
    const res = await apiClient.get('/budgets', { params });
    return res.data?.data?.budgets || [];
  },

  async create(payload) {
    const res = await apiClient.post('/budgets', payload);
    return res.data?.data?.budget;
  },

  async update(id, payload) {
    const res = await apiClient.put(`/budgets/${id}`, payload);
    return res.data?.data?.budget;
  },

  async delete(id) {
    const res = await apiClient.delete(`/budgets/${id}`);
    return res.data;
  },
};

export default budgetService;
