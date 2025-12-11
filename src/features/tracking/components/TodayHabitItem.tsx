import React from 'react';
import { View, Text, Pressable } from 'react-native';
import type { Habit, DailyStatusType } from '@/shared/types/habit';

interface TodayHabitItemProps {
  habit: Habit;
  status: DailyStatusType | null;
  currentValue: number | null;
  onSetDone: () => void;
  onSetNotDone: () => void;
  onOpenValueModal: () => void;
}

export const TodayHabitItem: React.FC<TodayHabitItemProps> = ({
  habit,
  status,
  currentValue,
  onSetDone,
  onSetNotDone,
  onOpenValueModal,
}) => {
  const statusLabel =
    status === 'DONE'
      ? '✅ انجام شده'
      : status === 'NOT_DONE'
      ? '❌ انجام نشده'
      : status === 'PARTIAL'
      ? '🕒 بخشی انجام شده'
      : 'هنوز ثبت نشده';

  const statusClass =
    status === 'DONE'
      ? 'bg-brand-primarySoft text-brand-primary border-brand-primary/40'
      : status === 'NOT_DONE'
      ? 'bg-red-50 text-red-600 border-red-200'
      : status === 'PARTIAL'
      ? 'bg-amber-50 text-amber-700 border-amber-200'
      : 'bg-slate-50 text-slate-500 border-slate-200';

  return (
    <View className="bg-white rounded-xl p-3 border border-brand-primary/10 mb-3">
      <Text className="font-iran text-brand-text text-sm font-semibold">
        {habit.title}
      </Text>

      {habit.target != null && (
        <Text className="font-iran text-brand-primary text-[11px] mt-1">
          هدف: {habit.target} {habit.unit ?? ''}
        </Text>
      )}

      {habit.target != null && currentValue != null && (
        <Text className="font-iran text-slate-500 text-[11px] mt-1">
          میزان انجام امروز: {currentValue} از {habit.target}{' '}
          {habit.unit ?? ''}
        </Text>
      )}

      <View className="flex-row items-center justify-between mt-2">
        <Text
          className={`px-2 py-1 rounded-full font-iran border text-[11px] ${statusClass}`}
        >
          وضعیت امروز: {statusLabel}
        </Text>
      </View>

      <View className="flex-row mt-3">
        <Pressable
          className="flex-1 py-2 rounded-xl font-iran bg-brand-primary items-center mr-2"
          onPress={onSetDone}
        >
          <Text className="font-iran text-white text-xs font-semibold">
            انجام شد
          </Text>
        </Pressable>
        <Pressable
          className="flex-1 py-2 rounded-xl font-iran bg-slate-200 items-center mr-2"
          onPress={onSetNotDone}
        >
          <Text className="font-iran text-slate-800 text-xs font-semibold">
            انجام نشد
          </Text>
        </Pressable>
        {habit.target != null && (
          <Pressable
            className="flex-1 py-2 rounded-xl font-iran bg-brand-primarySoft border border-brand-primary/40 items-center"
            onPress={onOpenValueModal}
          >
            <Text className="font-iran text-brand-primary text-xs font-semibold">
              ثبت مقدار
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  );
};
