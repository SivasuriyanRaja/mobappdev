import axios from 'axios';
import { useAuthStore } from '../store/authStore';

import { Platform } from 'react-native';

// Dynamically determine local API URL based on platform/emulator
let API_URL = 'http://localhost:5001/api';
if (Platform.OS === 'android') {
  // 10.0.2.2 is the special alias to your host loopback interface in Android Emulator
  API_URL = 'http://10.0.2.2:5001/api';
}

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
