import apiClient from './client.js';

export const categoryService = {
  async getAll() {
    const res = await apiClient.get('/categories');
    return res.data?.data?.categories || [];
  },

  async create(payload) {
    const res = await apiClient.post('/categories', payload);
    return res.data?.data?.category;
  },

  async update(id, payload) {
    const res = await apiClient.put(`/categories/${id}`, payload);
    return res.data?.data?.category;
  },

  async delete(id) {
    const res = await apiClient.delete(`/categories/${id}`);
    return res.data;
  },
};

export default categoryService;
