import { api } from '@/shared/api/client';
import {
  LoginPayload,
  RegisterPayload,
  ForgotPasswordPayload,
  AuthResponse,
} from '../model/auth.types';

export const authApi = {
  // Login user
  login: async (payload: LoginPayload): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/login', payload);
    return response as unknown as AuthResponse;
  },

  // Register new user
  register: async (payload: Omit<RegisterPayload, 'confirmPassword' | 'name'>): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/register', payload);
    return response as unknown as AuthResponse;
  },

  // Request password reset
  forgotPassword: async (payload: ForgotPasswordPayload): Promise<{ message: string }> => {
    const response = await api.post<{ message: string }>('/auth/forgot-password', payload);
    return response as unknown as { message: string };
  },

  // Logout user (optional - can be client-side only)
  logout: async (): Promise<void> => {
    await api.post('/auth/logout');
  },

  // Get current user
  me: async (): Promise<AuthResponse> => {
    const response = await api.get<AuthResponse>('/auth/me');
    return response as unknown as AuthResponse;
  },
};
