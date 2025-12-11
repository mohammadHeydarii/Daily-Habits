import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

import type {
  HabitDailyEntry,
  DailyStatusType,
  ISODate,
} from '@/shared/types/habit';
import { nowISODateTime, todayISO } from '@/shared/lib/date';

interface TrackingState {
  entries: HabitDailyEntry[];

  setDailyEntry: (params: {
    habitId: string;
    date: ISODate;
    status: DailyStatusType;
    value?: number | null;
  }) => void;

  removeEntriesForHabit: (habitId: string) => void;

  resetAll: () => void;
}

export const useTrackingStore = create<TrackingState>()(
  persist(
    (set, get) => ({
      entries: [],

      setDailyEntry({ habitId, date, status, value }) {
        set((state) => {
          const newEntry: HabitDailyEntry = {
            id: `${habitId}-${date}-${state.entries.length + 1}`,
            habitId,
            date,
            status,
            value: value ?? null,
            createdAt: nowISODateTime(),
          };

          return {
            entries: [...state.entries, newEntry],
          };
        });
      },

      removeEntriesForHabit(habitId) {
        set((state) => ({
          entries: state.entries.filter((e) => e.habitId !== habitId),
        }));
      },

      resetAll() {
        set(() => ({
          entries: [],
        }));
      },
    }),
    {
      name: 'tracking-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
