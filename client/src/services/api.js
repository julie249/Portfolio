import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const portfolioApi = {
  getAll: async () => (await api.get('/portfolio')).data.data,
  submitContact: async (payload) => (await api.post('/contact', payload)).data,
};

export const authApi = {
  me: async () => (await api.get('/auth/me')).data.data,
  login: async (credentials) => (await api.post('/auth/login', credentials)).data.data,
  logout: async () => (await api.post('/auth/logout')).data,
};

export const adminApi = {
  updateProject: async (id, data) => (await api.put(`/admin/projects/${id}`, data)).data.data,

  createSkill: async (data) => (await api.post('/admin/skills', data)).data.data,
  updateSkill: async (id, data) => (await api.put(`/admin/skills/${id}`, data)).data.data,
  deleteSkill: async (id) => (await api.delete(`/admin/skills/${id}`)).data,

  createCertificate: async (data) => (await api.post('/admin/certificates', data)).data.data,
  updateCertificate: async (id, data) =>
    (await api.put(`/admin/certificates/${id}`, data)).data.data,
  deleteCertificate: async (id) => (await api.delete(`/admin/certificates/${id}`)).data,

  getMessages: async () => (await api.get('/admin/messages')).data.data,
  markMessageRead: async (id) => (await api.patch(`/admin/messages/${id}/read`)).data.data,
  deleteMessage: async (id) => (await api.delete(`/admin/messages/${id}`)).data,

  updateConfig: async (data) => (await api.put('/admin/config', data)).data.data,
};

export default api;
