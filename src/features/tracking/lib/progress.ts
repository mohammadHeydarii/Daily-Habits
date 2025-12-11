import type { Habit } from '@/shared/types/habit';
import type { HabitDailyEntry } from '@/shared/types/habit';
import type { ISODate } from '@/shared/types/habit';

export function calculateDailyCompletionPercentage(
  habits: Habit[],
  entries: HabitDailyEntry[],
  date: ISODate
): number {
  if (!habits.length) return 0;

  let scoreSum = 0;

  for (const habit of habits) {
    const related = entries.filter(
      (e) => e.habitId === habit.id && e.date === date
    );
    if (!related.length) continue;

    const last = related[related.length - 1];

    if (last.status === 'DONE') {
      scoreSum += 1;
    } else if (last.status === 'PARTIAL') {
      if (
        habit.target != null &&
        last.value != null &&
        !Number.isNaN(last.value)
      ) {
        const ratio = Math.min(
          1,
          Math.max(0, last.value / habit.target)
        );
        scoreSum += ratio;
      } else {
        scoreSum += 0.5;
      }
    }
  }

  return (scoreSum / habits.length) * 100;
}
