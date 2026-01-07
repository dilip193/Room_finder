import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  }),
};

export const roomAPI = {
  getAllRooms: (params) => {
    // Remove empty values
    const cleanParams = {};
    Object.keys(params).forEach(key => {
      if (params[key] !== '' && params[key] !== null && params[key] !== undefined) {
        cleanParams[key] = params[key];
      }
    });
    return api.get('/rooms/', { params: cleanParams });
  },
  getMyRooms: () => api.get('/rooms/my-rooms'),
  getRoom: (id) => api.get(`/rooms/${id}`),
  createRoom: (formData) => api.post('/rooms/', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  updateRoom: (id, formData) => api.put(`/rooms/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  deleteRoom: (id) => api.delete(`/rooms/${id}`),
};

export default api;