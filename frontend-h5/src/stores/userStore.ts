import { create } from 'zustand';

interface UserState {
  phone: string; freeTimes: number; isPaid: boolean; maxDaily: number;
  setUser: (u: { phone: string; freeTimes: number; isPaid: boolean }) => void;
  updateQuota: (ft: number, ip: boolean, md?: number) => void;
  decrementFreeTimes: () => void; setPaid: (p: boolean) => void; reset: () => void;
}
export const useUserStore = create<UserState>((set) => ({
  phone: '', freeTimes: 0, isPaid: false, maxDaily: 1,
  setUser: (u) => set({ phone: u.phone, freeTimes: u.freeTimes, isPaid: u.isPaid }),
  updateQuota: (ft, ip, md) => set({ freeTimes: ft, isPaid: ip, maxDaily: md ?? (ip ? 15 : 1) }),
  decrementFreeTimes: () => set((s) => ({ freeTimes: Math.max(0, s.freeTimes - 1) })),
  setPaid: (p) => set({ isPaid: p, maxDaily: p ? 15 : 1 }),
  reset: () => set({ phone: '', freeTimes: 0, isPaid: false, maxDaily: 1 }),
}));
