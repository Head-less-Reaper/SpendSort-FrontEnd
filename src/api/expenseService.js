import apiClient from './client.js';

export const expenseService = {
  async getAll(params = {}) {
    const res = await apiClient.get('/expenses', { params });
    return res.data?.data || { expenses: [], pagination: {} };
  },

  async getById(id) {
    const res = await apiClient.get(`/expenses/${id}`);
    return res.data?.data?.expense;
  },

  async create(payload) {
    const res = await apiClient.post('/expenses', payload);
    return res.data?.data?.expense;
  },

  async update(id, payload) {
    const res = await apiClient.put(`/expenses/${id}`, payload);
    return res.data?.data?.expense;
  },

  async delete(id) {
    const res = await apiClient.delete(`/expenses/${id}`);
    return res.data;
  },

  async bulkDelete(ids) {
    const res = await apiClient.delete('/expenses/bulk', { data: { ids } });
    return res.data;
  },

  async exportCSV(params = {}, fileName = `spendsort_expenses_${new Date().toISOString().slice(0, 10)}.csv`) {
    const res = await apiClient.get('/expenses/export', {
      params,
      responseType: 'blob',
    });
    // Create download link and trigger browser download
    const url = window.URL.createObjectURL(new Blob([res.data], { type: 'text/csv' }));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  },
};

export default expenseService;
