import React from 'react';
import { View, Text, Pressable } from 'react-native';

interface AppHeaderProps {
  title: string;
  isGuest?: boolean;
  onPressMenu: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  isGuest,
  onPressMenu,
}) => {
  return (
    <View className="h-16 bg-brand-primary flex-row items-center justify-between px-4">
      <View className="w-9" />

      <View className="items-center">
        <Text className="font-iran text-white text-base font-bold">
          {title}
        </Text>
        {isGuest && (
          <Text className="font-iran text-white/80 text-[10px] mt-0.5">
            حالت مهمان{' '}
          </Text>
        )}
      </View>

      <Pressable
        onPress={onPressMenu}
        className="w-9 h-9 rounded-full items-center justify-center"
      >
        <Text className="font-iran text-white text-2xl">☰</Text>
      </Pressable>
    </View>
  );
};
