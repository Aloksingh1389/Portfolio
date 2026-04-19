import axios from 'axios';

const API = axios.create({ baseURL: process.env.REACT_APP_API_URL || '/api' });

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use((res) => res, (err) => {
  if (err.response?.status === 401) {
    localStorage.removeItem('adminToken');
    window.location.href = '/admin/login';
  }
  return Promise.reject(err);
});

export const authAPI = {
  login: (data) => API.post('/auth/login', data),
  getMe: () => API.get('/auth/me'),
  updatePassword: (data) => API.put('/auth/password', data),
};
export const projectsAPI = {
  getAll: (params) => API.get('/projects', { params }),
  getOne: (id) => API.get(`/projects/${id}`),
  create: (fd) => API.post('/projects', fd),
  update: (id, fd) => API.put(`/projects/${id}`, fd),
  delete: (id) => API.delete(`/projects/${id}`),
};
export const skillsAPI = {
  getAll: () => API.get('/skills'),
  create: (d) => API.post('/skills', d),
  update: (id, d) => API.put(`/skills/${id}`, d),
  delete: (id) => API.delete(`/skills/${id}`),
};
export const experienceAPI = {
  getAll: (params) => API.get('/experience', { params }),
  create: (d) => API.post('/experience', d),
  update: (id, d) => API.put(`/experience/${id}`, d),
  delete: (id) => API.delete(`/experience/${id}`),
};
export const certificatesAPI = {
  getAll: () => API.get('/certificates'),
  create: (fd) => API.post('/certificates', fd),
  update: (id, fd) => API.put(`/certificates/${id}`, fd),
  delete: (id) => API.delete(`/certificates/${id}`),
};
export const contactAPI = { send: (d) => API.post('/contact', d) };
export default API;
