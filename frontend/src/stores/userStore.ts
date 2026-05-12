import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UserState {
  phone: string;
  freeTimes: number;
  isPaid: boolean;
  maxDaily: number;
  setUser: (user: { phone: string; freeTimes: number; isPaid: boolean }) => void;
  updateQuota: (freeTimes: number, isPaid: boolean, maxDaily?: number) => void;
  decrementFreeTimes: () => void;
  setPaid: (paid: boolean) => void;
  reset: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      phone: '',
      freeTimes: 0,
      isPaid: false,
      maxDaily: 1,
      setUser: (user) => set({ phone: user.phone, freeTimes: user.freeTimes, isPaid: user.isPaid }),
      updateQuota: (freeTimes, isPaid, maxDaily) =>
        set({ freeTimes, isPaid, maxDaily: maxDaily ?? (isPaid ? 15 : 1) }),
      decrementFreeTimes: () => set((s) => ({ freeTimes: Math.max(0, s.freeTimes - 1) })),
      setPaid: (paid) => set({ isPaid: paid, maxDaily: paid ? 15 : 1 }),
      reset: () => set({ phone: '', freeTimes: 0, isPaid: false, maxDaily: 1 }),
    }),
    { name: 'user-storage' }
  )
);
