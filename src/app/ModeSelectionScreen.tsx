import React from 'react';
import { View, Text, Pressable, Image } from 'react-native';
import { useAuthStore } from '@/shared/store/authStore';

import KarafsLogo from '@assets/splash.png';

export const ModeSelectionScreen: React.FC = () => {
  const setMode = useAuthStore((s) => s.setMode);

  const handleSelectUser = () => {
    setMode('USER');
  };

  const handleSelectGuest = () => {
    setMode('GUEST');
  };

  return (
    <View className="flex-1 bg-brand-background px-6 justify-center">
      <View className="items-center mb-10">
        <View className="w-24 h-24 rounded-full bg-white shadow-sm items-center justify-center mb-5">
          <Image
            source={KarafsLogo}
            className="w-48 h-48"
            resizeMode="contain"
          />
        </View>

        <Text className="font-iran text-brand-text text-xl font-bold mb-1">
          عادت‌های سلامتی
        </Text>
      </View>

      <View className="space-y-6">
        <Pressable
          onPress={handleSelectUser}
          className="rounded-2xl bg-brand-primary px-4 py-4 flex-row items-center justify-between shadow-sm"
        >
          <View className="flex-1 mr-2">
            <Text className="font-iran text-white text-sm font-bold mb-1">
              شروع به عنوان کاربر
            </Text>
            <Text className="font-iran text-emerald-50/90 text-[11px] leading-4">
              عادت‌های شخصی اضافه کن، وضعیت روزانه‌ات رو ثبت کن و درصد
              پیشرفتت رو ببین.
            </Text>
          </View>
          <Text className="font-iran text-white text-2xl">✨</Text>
        </Pressable>

        <Pressable
          onPress={handleSelectGuest}
          className="rounded-2xl bg-white border mt-6 border-brand-primarySoft px-4 py-4 flex-row items-center justify-between"
        >
          <View className="flex-1 mr-2">
            <Text className="font-iran text-brand-text text-sm font-bold mb-1">
              مشاهده به عنوان مهمان
            </Text>
            <Text className="font-iran text-slate-500 text-[11px] leading-4">
              فقط داشبورد را می‌بینی، بدون امکان اضافه و حذف عادت یا
              ثبت وضعیت.
            </Text>
          </View>
          <Text className="font-iran text-brand-primary text-2xl">
            🕊️
          </Text>
        </Pressable>
      </View>
    </View>
  );
};
