import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to attach JWT token to all secure requests
api.interceptors.request.use((config) => {
  // Check if we are in browser to safely use localStorage
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Authenticaton APIs
export const requestOtp = (phoneNumber: string) => api.post('/auth/request-otp', { phoneNumber });
export const verifyOtp = (phoneNumber: string, otp: string) => api.post('/auth/verify', { phoneNumber, otp });

// Task APIs (Geofencing & Management)
export const getNearbyTasks = (lat: number, lng: number, radius: number = 3) => 
  api.get(`/tasks/nearby?lat=${lat}&lng=${lng}&radius=${radius}`);

export const postTask = (taskData: any) => api.post('/tasks', taskData);
export const applyForTask = (taskId: string) => api.post(`/tasks/${taskId}/apply`);
