import { create } from 'zustand';
import { useUserStore } from './userStore';

interface AuthState {
  token: string | null; isLoggedIn: boolean;
  login: (token: string, user: { phone: string; freeTimes: number; isPaid: boolean }) => void;
  logout: () => void;
}
export const useAuthStore = create<AuthState>((set) => ({
  token: localStorage.getItem('token'), isLoggedIn: !!localStorage.getItem('token'),
  login: (token, user) => {
    localStorage.setItem('token', token);
    set({ token, isLoggedIn: true });
    useUserStore.getState().setUser(user);
  },
  logout: () => {
    localStorage.removeItem('token');
    set({ token: null, isLoggedIn: false });
    useUserStore.getState().reset();
  },
}));
