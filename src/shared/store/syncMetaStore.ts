import { create } from 'zustand';

interface SyncMetaState {
  lastSyncedAt: string | null;
  setLastSyncedAt: (value: string | null) => void;
}

export const useSyncMetaStore = create<SyncMetaState>((set) => ({
  lastSyncedAt: null,
  setLastSyncedAt: (value) => set({ lastSyncedAt: value }),
}));
