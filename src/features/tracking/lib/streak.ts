import type {
  Habit,
  HabitDailyEntry,
  ISODate,
} from '../../../shared/types/habit';
import {
  compareISODate,
  previousDay,
} from '../../../shared/lib/date';

function isDayCompletedForHabit(
  habit: Habit,
  entriesForDay: HabitDailyEntry[]
): boolean {
  if (!entriesForDay.length) return false;

  const entry = entriesForDay[entriesForDay.length - 1];

  if (habit.target != null) {
    if (entry.value != null) {
      return entry.value >= habit.target;
    }
    return entry.status === 'DONE';
  }

  return entry.status === 'DONE';
}

export function calculateStreakForHabit(
  habit: Habit,
  allEntries: HabitDailyEntry[]
): number {
  const entriesForHabit = allEntries.filter(
    (e) => e.habitId === habit.id
  );
  if (!entriesForHabit.length) return 0;

  const byDate: Record<ISODate, HabitDailyEntry[]> = {};
  for (const e of entriesForHabit) {
    if (!byDate[e.date]) byDate[e.date] = [];
    byDate[e.date].push(e);
  }

  const completedDates: ISODate[] = Object.keys(byDate).filter(
    (date) => isDayCompletedForHabit(habit, byDate[date])
  );

  if (!completedDates.length) return 0;

  completedDates.sort(compareISODate);
  let streak = 1;
  let current: ISODate = completedDates[completedDates.length - 1];

  while (true) {
    const prev = previousDay(current);
    if (!completedDates.includes(prev)) break;
    streak += 1;
    current = prev;
  }

  return streak;
}
