import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Habit, HabitId } from '@/shared/types/habit';
import { todayISO } from '@/shared/lib/date';

interface HabitState {
  habits: Habit[];
  addHabit: (input: {
    title: string;
    description?: string;
    target?: number;
    unit?: string;
  }) => void;
  updateHabit: (
    id: HabitId,
    patch: Partial<
      Pick<Habit, 'title' | 'description' | 'target' | 'unit'>
    >
  ) => void;
  deleteHabit: (id: HabitId) => void;
  resetAll: () => void;
}

const PRESET_HABITS: Habit[] = [
  {
    id: 'preset-water',
    kind: 'PRESET',
    title: 'نوشیدن ۸ لیوان آب',
    description: 'هیدراته موندن در طول روز',
    target: 8,
    unit: 'لیوان',
    isActive: true,
    createdAt: todayISO(),
  },
  {
    id: 'preset-meditation',
    kind: 'PRESET',
    title: '۱۰ دقیقه مدیتیشن',
    description: 'آرام‌سازی ذهن',
    target: 10,
    unit: 'دقیقه',
    isActive: true,
    createdAt: todayISO(),
  },
];

export const useHabitStore = create<HabitState>()(
  persist(
    (set, get) => ({
      habits: PRESET_HABITS,

      addHabit(input) {
        const now = todayISO();

        const newHabit: Habit = {
          id: `custom-${now}-${Math.random()
            .toString(36)
            .slice(2, 8)}`,
          kind: 'CUSTOM',
          title: input.title,
          description: input.description,
          target: input.target,
          unit: input.unit,
          isActive: true,
          createdAt: now,
        };

        set((state) => ({
          habits: [...state.habits, newHabit],
        }));
      },

      updateHabit(id, patch) {
        set((state) => ({
          habits: state.habits.map((h) =>
            h.id === id
              ? {
                  ...h,
                  ...patch,
                }
              : h
          ),
        }));
      },

      deleteHabit(id) {
        set((state) => ({
          habits: state.habits.filter((h) => h.id !== id),
        }));
      },

      resetAll() {
        set(() => ({
          habits: PRESET_HABITS,
        }));
      },
    }),
    {
      name: 'habit-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
