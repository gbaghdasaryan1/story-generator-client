import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios';

// Base API configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://172.20.10.3:5050/api';

// Create axios instance
export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Add auth token if available
    const token = typeof window !== 'undefined' ? localStorage.getItem('auth-token') : null;
    
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Log request in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`);
    }

    return config;
  },
  (error: AxiosError) => {
    console.error('[API Request Error]', error);
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    // Log response in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`[API Response] ${response.config.url}`, response.status);
    }

    return response.data;
  },
  (error: AxiosError) => {
    // Handle common errors
    if (error.response) {
      const { status } = error.response;

      switch (status) {
        case 401:
          // Unauthorized - clear token and redirect to login
          if (typeof window !== 'undefined') {
            localStorage.removeItem('auth-token');
            // You can add redirect logic here
            // window.location.href = '/login';
          }
          break;
        case 403:
          console.error('[API] Forbidden access');
          break;
        case 404:
          console.error('[API] Resource not found');
          break;
        case 500:
          console.error('[API] Internal server error');
          break;
        default:
          console.error(`[API Error] Status ${status}`);
      }
    } else if (error.request) {
      console.error('[API] No response received', error.message);
    } else {
      console.error('[API] Request setup error', error.message);
    }

    return Promise.reject(error);
  }
);

// API helper functions
export const api = {
  get: <T>(url: string, config?: Parameters<typeof apiClient.get>[1]) => apiClient.get<T>(url, config),
  post: <T>(url: string, data?: unknown, config?: Parameters<typeof apiClient.post>[2]) => apiClient.post<T>(url, data, config),
  put: <T>(url: string, data?: unknown, config?: Parameters<typeof apiClient.put>[2]) => apiClient.put<T>(url, data, config),
  patch: <T>(url: string, data?: unknown, config?: Parameters<typeof apiClient.patch>[2]) => apiClient.patch<T>(url, data, config),
  delete: <T>(url: string, config?: Parameters<typeof apiClient.delete>[1]) => apiClient.delete<T>(url, config),
};
