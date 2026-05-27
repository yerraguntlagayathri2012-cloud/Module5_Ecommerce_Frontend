// src/utils/axiosInstance.js
// Central Axios setup — automatically adds JWT token to all requests

import axios from 'axios';

const axiosInstance = axios.create({
  // Uses VITE_API_URL in production, falls back to /api (proxied) in development
  baseURL: import.meta.env.VITE_API_URL || '/api',
});

// Request interceptor: attach token from localStorage before every request
axiosInstance.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (user?.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle 401 (expired/invalid token)
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired — clear user data and redirect to login
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
