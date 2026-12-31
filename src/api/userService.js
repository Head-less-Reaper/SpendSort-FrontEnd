import apiClient from './client.js';

export const userService = {
  async getProfile() {
    const res = await apiClient.get('/users/me');
    return res.data?.data?.user;
  },

  async updateProfile(payload) {
    const res = await apiClient.put('/users/me', payload);
    return res.data?.data?.user;
  },

  async changePassword(payload) {
    const res = await apiClient.post('/auth/change-password', payload);
    return res.data;
  },

  async forgotPassword(email) {
    const res = await apiClient.post('/auth/forgotPassword', { email });
    return res.data;
  },

  async resetPassword(token, newPassword) {
    const res = await apiClient.post(`/auth/resetForgotPassword/${encodeURIComponent(token)}`, { newPassword });
    return res.data;
  },

  async verifyEmail(token) {
    const res = await apiClient.get(`/auth/verify-email/${encodeURIComponent(token)}`);
    return res.data;
  },

  async resendVerificationEmail() {
    const res = await apiClient.post('/auth/resend-email-verification');
    return res.data;
  },

  async deleteAccount() {
    const res = await apiClient.delete('/users/me');
    return res.data;
  },
};

export default userService;

