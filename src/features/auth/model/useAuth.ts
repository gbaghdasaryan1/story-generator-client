import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/router';
import { useAuthStore } from '../model/auth.store';
import { authApi } from '../api/auth.api';
import { LoginPayload, RegisterPayload } from '../model/auth.types';
import { QUERY_KEYS } from '@/shared/types';

export function useAuth() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { user, accessToken, isAuthenticated, setUser, logout: logoutStore, updateProfile } = useAuthStore();

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      setUser(data.user, data.accessToken);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ME });
      router.push('/dashboard');
    },
    onError: (error: Error) => {
      console.error('Login failed:', error);
    },
  });

  // Register mutation
  const registerMutation = useMutation({
    mutationFn: (data: Omit<RegisterPayload, 'confirmPassword'>) => authApi.register(data),
    onSuccess: (data) => {
      setUser(data.user, data.accessToken);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ME });
      router.push('/dashboard');
    },
    onError: (error: Error) => {
      console.error('Registration failed:', error);
    },
  });

  // Logout mutation
  const logoutMutation = useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      logoutStore();
      queryClient.clear();
      router.push('/login');
    },
    onError: () => {
      // Logout locally even if server request fails
      logoutStore();
      queryClient.clear();
      router.push('/login');
    },
  });

  // Forgot password mutation
  const forgotPasswordMutation = useMutation({
    mutationFn: (email: string) => authApi.forgotPassword({ email }),
  });

  // Get current user query
  const { data: currentUser, isLoading: isLoadingUser } = useQuery({
    queryKey: QUERY_KEYS.ME,
    queryFn: authApi.me,
    enabled: isAuthenticated && !!accessToken,
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const login = (credentials: LoginPayload) => {
    return loginMutation.mutateAsync(credentials);
  };

  const register = (data: Omit<RegisterPayload, 'confirmPassword'>) => {
    return registerMutation.mutateAsync(data);
  };

  const logout = () => {
    return logoutMutation.mutateAsync();
  };

  const forgotPassword = (email: string) => {
    return forgotPasswordMutation.mutateAsync(email);
  };

  return {
    // State
    user: currentUser?.user || user,
    isAuthenticated,
    isLoading: isLoadingUser || loginMutation.isPending || registerMutation.isPending,
    
    // Actions
    login,
    register,
    logout,
    forgotPassword,
    updateProfile,
    
    // Mutation states
    loginError: loginMutation.error,
    registerError: registerMutation.error,
    forgotPasswordError: forgotPasswordMutation.error,
    
    isLoggingIn: loginMutation.isPending,
    isRegistering: registerMutation.isPending,
    isForgettingPassword: forgotPasswordMutation.isPending,
  };
}

// Hook for protected pages
export function useRequireAuth(redirectUrl = '/login') {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  if (!isLoading && !isAuthenticated) {
    router.push(redirectUrl);
  }

  return { isAuthenticated, isLoading };
}

// Hook for guest-only pages (login, register)
export function useRequireGuest(redirectUrl = '/dashboard') {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  if (!isLoading && isAuthenticated) {
    router.push(redirectUrl);
  }

  return { isGuest: !isAuthenticated, isLoading };
}
