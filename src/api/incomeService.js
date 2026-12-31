import apiClient from './client.js';

export const incomeService = {
  async getAll(params = {}) {
    const res = await apiClient.get('/incomes', { params });
    return res.data?.data || { incomes: [], pagination: {} };
  },

  async create(payload) {
    const res = await apiClient.post('/incomes', payload);
    return res.data?.data?.income;
  },

  async update(id, payload) {
    const res = await apiClient.put(`/incomes/${id}`, payload);
    return res.data?.data?.income;
  },

  async delete(id) {
    const res = await apiClient.delete(`/incomes/${id}`);
    return res.data;
  },
};

export default incomeService;
