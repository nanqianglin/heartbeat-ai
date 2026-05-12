import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import Taro from '@tarojs/taro';
import { useUserStore } from './userStore';

interface AuthState {
  token: string | null;
  isLoggedIn: boolean;
  login: (token: string, user: { phone: string; freeTimes: number; isPaid: boolean }) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      isLoggedIn: false,
      login: (token, user) => {
        set({ token, isLoggedIn: true });
        useUserStore.getState().setUser(user);
      },
      logout: () => {
        set({ token: null, isLoggedIn: false });
        useUserStore.getState().reset();
        Taro.removeStorageSync('auth-storage');
        Taro.removeStorageSync('user-storage');
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ token: state.token, isLoggedIn: state.isLoggedIn }),
    }
  )
);
