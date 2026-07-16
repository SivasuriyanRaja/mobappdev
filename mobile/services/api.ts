import axios from 'axios';
import { useAuthStore } from '../store/authStore';

import { Platform } from 'react-native';
import Constants from 'expo-constants';

// Dynamically determine local API URL based on platform/emulator
let API_URL = 'http://localhost:5001/api';

const hostUri = Constants.expoConfig?.hostUri;
if (hostUri) {
  // Extracts the IP address of your computer running the Expo server
  const ipAddress = hostUri.split(':')[0];
  API_URL = `http://${ipAddress}:5001/api`;
} else if (Platform.OS === 'android') {
  // Fallback for standard Android Emulator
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
