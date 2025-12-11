import React from 'react';
import { View, Text } from 'react-native';
import type { Habit, HabitDailyEntry } from '@/shared/types/habit';
import { calculateStreakForHabit } from '@/features/tracking/lib/streak';

interface HabitStreakListProps {
  habits: Habit[];
  entries: HabitDailyEntry[];
}

export const HabitStreakList: React.FC<HabitStreakListProps> = ({
  habits,
  entries,
}) => {
  if (!habits.length) {
    return (
      <View>
        <Text className="font-iran text-slate-500 text-xs">
          هنوز عادتی برای نمایش streak وجود ندارد.
        </Text>
      </View>
    );
  }

  return (
    <View>
      <Text className="font-iran text-brand-text text-sm font-semibold mb-2">
        عادت‌ها
      </Text>

      {habits.map((habit) => {
        const streak = calculateStreakForHabit(habit, entries);

        return (
          <View
            key={habit.id}
            className="bg-white rounded-xl p-3 border border-brand-primary/10 mb-2 flex-row items-center justify-between"
          >
            <View className="flex-1 mr-2">
              <Text className="font-iran text-brand-text text-sm font-semibold">
                {habit.title}
              </Text>
              {habit.description && (
                <Text className="font-iran text-slate-500 text-[11px] mt-0.5">
                  {habit.description}
                </Text>
              )}
            </View>
            <View className="items-end">
              <Text className="font-iran text-brand-primary text-xs font-semibold">
                streak فعلی
              </Text>
              <Text className="font-iran text-brand-primary text-lg font-bold">
                {streak}
              </Text>
            </View>
          </View>
        );
      })}
    </View>
  );
};
