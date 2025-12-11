import { create } from 'zustand';

export type AppMode = 'UNSET' | 'USER' | 'GUEST';

interface AuthState {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  mode: 'UNSET',
  setMode: (mode) => set({ mode }),
}));
