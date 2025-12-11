import React, { useState } from 'react';
import { View, Text, FlatList } from 'react-native';

import { useHabitStore } from '@/features/habits/store/habitStore';
import { useTrackingStore } from '@/features/tracking/store/trackingStore';
import { todayISO } from '@/shared/lib/date';
import type { Habit, DailyStatusType } from '@/shared/types/habit';

import { TodayHabitItem } from '@/features/tracking/components/TodayHabitItem';
import { ValueModal } from '@/features/tracking/components/ValueModal';

export const TodayScreen: React.FC = () => {
  const habits = useHabitStore((s) => s.habits);
  const entries = useTrackingStore((s) => s.entries);
  const setDailyEntry = useTrackingStore((s) => s.setDailyEntry);

  const today = todayISO();

  const [valueModalOpen, setValueModalOpen] = useState(false);
  const [valueHabit, setValueHabit] = useState<Habit | null>(null);
  const [valueInput, setValueInput] = useState('');

  const getStatusForHabit = (
    habitId: string
  ): DailyStatusType | null => {
    const filtered = entries.filter(
      (e) => e.habitId === habitId && e.date === today
    );
    if (!filtered.length) return null;
    return filtered[filtered.length - 1].status;
  };

  const getValueForHabit = (habitId: string): number | null => {
    const filtered = entries.filter(
      (e) => e.habitId === habitId && e.date === today
    );
    if (!filtered.length) return null;
    return filtered[filtered.length - 1].value ?? null;
  };

  const openValueModal = (habit: Habit) => {
    setValueHabit(habit);
    const currentValue = getValueForHabit(habit.id);
    setValueInput(currentValue != null ? String(currentValue) : '');
    setValueModalOpen(true);
  };

  const handleConfirmValue = () => {
    if (!valueHabit) return;
    const raw = Number(valueInput);
    const value = Number.isNaN(raw) ? 0 : raw;

    let status: DailyStatusType;
    if (!value || value <= 0) {
      status = 'NOT_DONE';
    } else if (
      valueHabit.target != null &&
      value >= valueHabit.target
    ) {
      status = 'DONE';
    } else {
      status = 'PARTIAL';
    }

    setDailyEntry({
      habitId: valueHabit.id,
      date: today,
      status,
      value,
    });

    setValueModalOpen(false);
    setValueHabit(null);
    setValueInput('');
  };

  const handleCancelValueModal = () => {
    setValueModalOpen(false);
    setValueHabit(null);
    setValueInput('');
  };

  const renderItem = ({ item }: { item: Habit }) => {
    const status = getStatusForHabit(item.id);
    const currentValue = getValueForHabit(item.id);

    return (
      <TodayHabitItem
        habit={item}
        status={status}
        currentValue={currentValue}
        onSetDone={() =>
          setDailyEntry({
            habitId: item.id,
            date: today,
            status: 'DONE',
            value: item.target,
          })
        }
        onSetNotDone={() =>
          setDailyEntry({
            habitId: item.id,
            date: today,
            status: 'NOT_DONE',
            value: 0,
          })
        }
        onOpenValueModal={() => openValueModal(item)}
      />
    );
  };

  return (
    <View className="flex-1 bg-brand-background pt-3 pb-24">
      <Text className=" font-iran text-brand-text text-base font-semibold mb-2 px-4">
        ثبت وضعیت امروز
      </Text>

      <FlatList
        data={habits}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingBottom: 16,
        }}
      />

      <ValueModal
        visible={valueModalOpen}
        habit={valueHabit}
        valueInput={valueInput}
        onChangeValueInput={setValueInput}
        onCancel={handleCancelValueModal}
        onConfirm={handleConfirmValue}
      />
    </View>
  );
};
