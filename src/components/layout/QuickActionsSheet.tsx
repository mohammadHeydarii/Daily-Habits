import React from 'react';
import { View, Text, Pressable, Modal } from 'react-native';

interface QuickActionsSheetProps {
  visible: boolean;
  onClose: () => void;
  onResetData: () => void;
  onSync: () => void;
  syncLoading: boolean;
  onBackToModeSelection?: () => void;
}

export const QuickActionsSheet: React.FC<QuickActionsSheetProps> = ({
  visible,
  onClose,
  onResetData,
  onSync,
  syncLoading,
  onBackToModeSelection,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-end bg-black/40">
        <Pressable className="flex-1" onPress={onClose} />

        <View className="bg-white rounded-t-3xl px-4 pt-3 pb-6 border-t border-brand-primarySoft/40">
          <View className="w-12 h-1.5 bg-slate-200 rounded-full self-center mb-3" />

          <Text className="font-iran text-brand-text text-base font-bold mb-2">
            عملیات سریع
          </Text>

          <Pressable
            className="flex-row items-center justify-between py-2 px-2 rounded-xl bg-emerald-50 mb-2"
            onPress={onSync}
            disabled={syncLoading}
          >
            <View>
              <Text className="font-iran text-emerald-800 text-sm font-semibold">
                Sync با Mock API
              </Text>
              <Text className="font-iran text-slate-500 text-[11px] mt-0.5">
                همگام‌سازی عادت‌ها و لاگ‌ها با snapshot سرور ماک
              </Text>
            </View>
            <Text className="font-iran text-emerald-500 text-lg">
              {syncLoading ? '…' : '🔄'}
            </Text>
          </Pressable>

          <Pressable
            className="flex-row items-center justify-between py-2 px-2 rounded-xl bg-red-50 mb-2"
            onPress={onResetData}
          >
            <View>
              <Text className="font-iran text-red-700 text-sm font-semibold">
                Reset تمام داده‌ها
              </Text>
              <Text className="font-iran text-red-400 text-[11px] mt-0.5">
                حذف همه‌ی عادت‌های شخصی و لاگ‌های روزانه
              </Text>
            </View>
            <Text className="font-iran text-red-500 text-lg">🗑️</Text>
          </Pressable>

          {onBackToModeSelection && (
            <Pressable
              className="flex-row items-center justify-between py-2 px-2 rounded-xl bg-slate-50 mb-2"
              onPress={() => {
                onBackToModeSelection();
                onClose();
              }}
            >
              <View>
                <Text className="font-iran text-slate-800 text-sm font-semibold">
                  تغییر حالت کاربر / مهمان
                </Text>
                <Text className="font-iran text-slate-500 text-[11px] mt-0.5">
                  برگشت به صفحه انتخاب تا دوباره بین کاربر عادی و
                  مهمان تصمیم بگیری.
                </Text>
              </View>
              <Text className="font-iran text-slate-500 text-lg">
                ↩️
              </Text>
            </Pressable>
          )}

          <Pressable
            className="mt-3 py-2 rounded-xl bg-slate-100 items-center"
            onPress={onClose}
          >
            <Text className="font-iran text-slate-700 text-sm font-semibold">
              بستن
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};
