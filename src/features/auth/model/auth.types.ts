export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
}

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  
  // Actions
  setUser: (user: User, accessToken: string) => void;
  logout: () => void;
  clearAuth: () => void;
  updateProfile: (updates: Partial<User>) => void;
}
