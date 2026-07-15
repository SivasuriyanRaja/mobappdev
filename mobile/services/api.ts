import axios from 'axios';
import { useAuthStore } from '../store/authStore';

// Update this to your local computer's IP address if testing on a physical device via LAN
// e.g., 'http://192.168.1.100:5001/api'
const API_URL = 'http://192.168.1.6:5001/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
