import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api', // Adjust the baseURL to where your backend is running
});

export const getLatestReadings = () => API.get('/dashboard/latest');
export const getSensorReadings = (sensorId, limit) => 
    API.get(`/sensors/${sensorId}/data${limit ? `?limit=${limit}` : ''}`);
export const login = (formData) => API.post('/user/login', formData);
export const register = (formData) => API.post('/user/register', formData);

export const getAlerts = () => API.get('/alerts');

export const getUsers = () => API.get('/users');
export const addSensor = (sensorData) => API.post('/sensors', sensorData);

// Add a request interceptor to include the token in headers
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
