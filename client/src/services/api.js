import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to request headers
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth Services
export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

// Student Services
export const studentService = {
  getAllStudents: (params) => api.get('/students', { params }),
  getStudentById: (id) => api.get(`/students/${id}`),
  createStudent: (data) => api.post('/students', data),
  updateStudent: (id, data) => api.put(`/students/${id}`, data),
  deleteStudent: (id) => api.delete(`/students/${id}`),
};

// Dropout Services
export const dropoutService = {
  getAllDropouts: (params) => api.get('/dropouts', { params }),
  getDropoutById: (id) => api.get(`/dropouts/${id}`),
  createDropout: (data) => api.post('/dropouts', data),
  updateDropout: (id, data) => api.put(`/dropouts/${id}`, data),
  deleteDropout: (id) => api.delete(`/dropouts/${id}`),
};

// Analytics Services
export const analyticsService = {
  getStats: () => api.get('/analytics/stats'),
  getByUniversity: () => api.get('/analytics/by-university'),
  getByGender: () => api.get('/analytics/by-gender'),
  getByCaste: () => api.get('/analytics/by-caste'),
  getByArea: () => api.get('/analytics/by-area'),
  getByYearSemester: () => api.get('/analytics/by-year-semester'),
  getTrends: () => api.get('/analytics/trends'),
  getHighRiskGroups: () => api.get('/analytics/high-risk-groups'),
};

export default api;
