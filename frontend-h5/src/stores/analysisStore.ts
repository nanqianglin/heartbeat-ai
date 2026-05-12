import { create } from 'zustand';
import type { AnalysisResult } from '../types';

interface AnalysisState {
  result: AnalysisResult | null; isLoading: boolean; error: string | null;
  setResult: (r: AnalysisResult) => void; setLoading: (l: boolean) => void;
  setError: (e: string | null) => void; clearResult: () => void;
}
export const useAnalysisStore = create<AnalysisState>((set) => ({
  result: null, isLoading: false, error: null,
  setResult: (r) => set({ result: r, isLoading: false, error: null }),
  setLoading: (l) => set({ isLoading: l, error: null }),
  setError: (e) => set({ error: e, isLoading: false }),
  clearResult: () => set({ result: null, isLoading: false, error: null }),
}));
