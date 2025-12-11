import React from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  Modal,
} from 'react-native';

type Mode = 'create' | 'edit';

interface HabitModalProps {
  visible: boolean;
  mode: Mode;
  title: string;
  description: string;
  target: string;
  onChangeTitle: (v: string) => void;
  onChangeDescription: (v: string) => void;
  onChangeTarget: (v: string) => void;
  onCancel: () => void;
  onSubmit: () => void;
}

export const HabitModal: React.FC<HabitModalProps> = ({
  visible,
  mode,
  title,
  description,
  target,
  onChangeTitle,
  onChangeDescription,
  onChangeTarget,
  onCancel,
  onSubmit,
}) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View className="flex-1 bg-black/40 justify-center px-4">
        <View className="bg-white rounded-2xl p-4 border border-brand-primary/10">
          <Text className="font-iran text-brand-text text-base font-bold mb-3">
            {mode === 'create' ? 'عادت جدید' : 'ویرایش عادت'}
          </Text>

          <TextInput
            placeholder="عنوان عادت (الزامی)"
            placeholderTextColor="#9ca3af"
            value={title}
            onChangeText={onChangeTitle}
            className="bg-brand-primarySoft rounded-xl px-3 py-2 text-brand-text border border-brand-primary/10 mb-2 text-sm"
          />

          <TextInput
            placeholder="توضیحات (اختیاری)"
            placeholderTextColor="#9ca3af"
            value={description}
            onChangeText={onChangeDescription}
            className=" font-iran bg-brand-primarySoft rounded-xl px-3 py-2 text-brand-text border border-brand-primary/10 mb-2 text-sm"
          />

          <TextInput
            placeholder="هدف عددی (اختیاری – مثلا ۳۰ دقیقه)"
            placeholderTextColor="#9ca3af"
            value={target}
            onChangeText={onChangeTarget}
            keyboardType="numeric"
            className=" font-iran bg-brand-primarySoft rounded-xl px-3 py-2 text-brand-text border border-brand-primary/10 mb-2 text-sm"
          />

          <View className="flex-row justify-end gap-2 mt-2">
            <Pressable
              className="px-3 py-2 rounded-xl bg-slate-100 ml-2"
              onPress={onCancel}
            >
              <Text className="font-iran text-slate-700 text-xs font-semibold">
                انصراف
              </Text>
            </Pressable>
            <Pressable
              className="px-3 py-2 rounded-xl bg-brand-primary"
              onPress={onSubmit}
            >
              <Text className="font-iran text-white text-xs font-semibold">
                {mode === 'create' ? 'ثبت' : 'ذخیره تغییرات'}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};
