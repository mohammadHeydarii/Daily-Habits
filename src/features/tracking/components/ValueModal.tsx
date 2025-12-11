import React from 'react';
import {
  View,
  Text,
  Pressable,
  Modal,
  TextInput,
} from 'react-native';
import type { Habit } from '@/shared/types/habit';

interface ValueModalProps {
  visible: boolean;
  habit: Habit | null;
  valueInput: string;
  onChangeValueInput: (v: string) => void;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ValueModal: React.FC<ValueModalProps> = ({
  visible,
  habit,
  valueInput,
  onChangeValueInput,
  onCancel,
  onConfirm,
}) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View className="flex-1 bg-black/40 justify-center px-6">
        <View className="bg-white rounded-2xl p-4 border border-brand-primary/10">
          <Text className=" font-iran text-brand-text text-base font-bold mb-2">
            ثبت میزان انجام
          </Text>

          {habit && (
            <Text className="font-iran text-slate-500 text-xs mb-2">
              {habit.title}{' '}
              {habit.target != null &&
                `– هدف: ${habit.target} ${habit.unit ?? ''}`}
            </Text>
          )}

          <TextInput
            placeholder="مثلاً ۱۵"
            placeholderTextColor="#9ca3af"
            keyboardType="numeric"
            value={valueInput}
            onChangeText={onChangeValueInput}
            className="bg-brand-primarySoft font-iran rounded-xl px-3 py-2 text-brand-text border border-brand-primary/10 mb-3 text-sm"
          />

          <View className="flex-row justify-end gap-2">
            <Pressable
              className="px-3 font-iran py-2 rounded-xl bg-slate-100 ml-2"
              onPress={onCancel}
            >
              <Text className="font-iran text-slate-700 text-xs font-semibold">
                انصراف
              </Text>
            </Pressable>
            <Pressable
              className="px-3 font-iran py-2 rounded-xl bg-brand-primary"
              onPress={onConfirm}
            >
              <Text className="font-iran text-white text-xs font-semibold">
                ثبت
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};
