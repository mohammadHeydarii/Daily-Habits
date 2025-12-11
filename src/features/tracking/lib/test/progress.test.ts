import { calculateDailyCompletionPercentage } from '../progress';
import type {
  Habit,
  HabitDailyEntry,
  ISODate,
} from '@/shared/types/habit';

const TODAY: ISODate = '2025-12-11';

function makeHabit(partial: Partial<Habit> = {}): Habit {
  return {
    id: partial.id ?? 'habit-1',
    kind: partial.kind ?? 'CUSTOM',
    title: partial.title ?? 'تست عادت',
    description: partial.description,
    target: partial.target,
    unit: partial.unit,
    isActive: partial.isActive ?? true,
    createdAt: partial.createdAt ?? TODAY,
  };
}

function makeEntry(
  partial: Partial<HabitDailyEntry> = {}
): HabitDailyEntry {
  return {
    id: partial.id ?? 'entry-1',
    habitId: partial.habitId ?? 'habit-1',
    date: partial.date ?? TODAY,
    status: partial.status ?? 'DONE',
    value: partial.value ?? null,
    createdAt: partial.createdAt ?? `${TODAY}T10:00:00Z`,
  };
}

describe('calculateDailyCompletionPercentage', () => {
  it('returns 0 when there is no habit', () => {
    const result = calculateDailyCompletionPercentage([], [], TODAY);
    expect(result).toBe(0);
  });

  it('counts fully completed habits among target-based habits', () => {
    const habits: Habit[] = [
      makeHabit({ id: 'h1', title: 'آب', target: 8 }),
      makeHabit({ id: 'h2', title: 'مدیتیشن', target: 10 }),
      makeHabit({ id: 'h3', title: 'پیاده‌روی' }),
    ];

    const entries: HabitDailyEntry[] = [
      makeEntry({
        id: 'e1',
        habitId: 'h1',
        status: 'DONE',
        date: TODAY,
      }),
      makeEntry({
        id: 'e2',
        habitId: 'h2',
        status: 'PARTIAL',
        date: TODAY,
        value: 5,
      }),
      makeEntry({
        id: 'e3',
        habitId: 'h3',
        status: 'NOT_DONE',
        date: TODAY,
      }),
    ];

    const result = calculateDailyCompletionPercentage(
      habits,
      entries,
      TODAY
    );

    expect(result).toBeCloseTo(50, 5);
  });

  it('uses the last entry of the day for each habit', () => {
    const habits: Habit[] = [
      makeHabit({ id: 'h1', title: 'آب', target: 8 }),
    ];

    const entries: HabitDailyEntry[] = [
      makeEntry({
        id: 'e1',
        habitId: 'h1',
        status: 'NOT_DONE',
        date: TODAY,
        createdAt: `${TODAY}T08:00:00Z`,
      }),
      makeEntry({
        id: 'e2',
        habitId: 'h1',
        status: 'DONE',
        date: TODAY,
        createdAt: `${TODAY}T20:00:00Z`,
      }),
    ];

    const result = calculateDailyCompletionPercentage(
      habits,
      entries,
      TODAY
    );

    expect(result).toBe(100);
  });
});
