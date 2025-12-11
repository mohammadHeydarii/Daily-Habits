import React from 'react';
import { View, Text, Pressable } from 'react-native';
import type { Habit } from '@/shared/types/habit';

interface HabitListItemProps {
  habit: Habit;
  onEdit: () => void;
  onDelete?: () => void;
}

export const HabitListItem: React.FC<HabitListItemProps> = ({
  habit,
  onEdit,
  onDelete,
}) => {
  const isCustom = habit.kind === 'CUSTOM';

  return (
    <View className="flex-row items-center p-3 rounded-xl bg-white border border-brand-primary/10 mb-2">
      <View className="flex-1 mr-2">
        <Text className="font-iran text-brand-text text-sm font-semibold">
          {habit.title}
        </Text>

        {habit.description && (
          <Text className="font-iran text-slate-500 text-[11px] mt-0.5">
            {habit.description}
          </Text>
        )}

        {habit.target != null && (
          <Text className="font-iran text-brand-primary text-[11px] mt-1">
            هدف: {habit.target} {habit.unit ?? ''}
          </Text>
        )}

        <Text className="font-iran text-slate-400 text-[10px] mt-1">
          {habit.kind === 'PRESET' ? 'عادت پیش‌فرض' : 'عادت شخصی'}
        </Text>
      </View>

      <View className="flex-row items-center">
        <Pressable
          className="px-3 py-1 rounded-lg bg-brand-primarySoft border border-brand-primary/40 ml-2"
          onPress={onEdit}
        >
          <Text className="font-iran text-brand-primary text-[11px] font-semibold">
            ویرایش
          </Text>
        </Pressable>

        {isCustom && onDelete && (
          <Pressable
            className="px-3 py-1 rounded-lg bg-red-50 border border-red-200 ml-2"
            onPress={onDelete}
          >
            <Text className="font-iran text-red-600 text-[11px] font-semibold">
              حذف
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  );
};
