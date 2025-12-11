import React from 'react';
import { View, Text, Pressable } from 'react-native';
import type { TabKey } from '@/shared/types/navigation';

interface BottomTabBarProps {
  activeTab: TabKey;
  onChangeTab: (tab: TabKey) => void;
  isGuest?: boolean;
}

interface TabButtonProps {
  icon: string;
  label: string;
  tab: TabKey;
  activeTab: TabKey;
  onChangeTab: (tab: TabKey) => void;
  disabled?: boolean;
}

const TabButton: React.FC<TabButtonProps> = ({
  icon,
  label,
  tab,
  activeTab,
  onChangeTab,
  disabled,
}) => {
  const isActive = activeTab === tab;

  const baseTextColor = disabled
    ? 'text-slate-300'
    : isActive
    ? 'text-brand-primary'
    : 'text-slate-400';

  const baseLabelColor = disabled
    ? 'text-slate-300'
    : isActive
    ? 'text-brand-primary font-semibold'
    : 'text-slate-400';

  const underlineClass = disabled
    ? 'bg-transparent'
    : isActive
    ? 'bg-brand-primary'
    : 'bg-transparent';

  const handlePress = () => {
    if (disabled) return;
    onChangeTab(tab);
  };

  return (
    <Pressable
      onPress={handlePress}
      className="flex-1 items-center justify-center py-1"
    >
      <View className="flex-row items-center">
        <Text className={`text-base mr-2 font-iran ${baseTextColor}`}>
          {icon}
        </Text>
        <Text className={`text-[11px] font-iran ${baseLabelColor}`}>
          {label}
        </Text>
      </View>
      <View
        className={`mt-1 h-1 w-24 rounded-full ${underlineClass}`}
      />
    </Pressable>
  );
};

export const BottomTabBar: React.FC<BottomTabBarProps> = ({
  activeTab,
  onChangeTab,
  isGuest,
}) => {
  return (
    <View className="bg-white border-t border-brand-primarySoft/40">
      <View className="flex-row items-center justify-between px-8 py-2">
        <TabButton
          icon="🥇"
          label="داشبورد"
          tab="dashboard"
          activeTab={activeTab}
          onChangeTab={onChangeTab}
        />
        <TabButton
          icon="✅"
          label="عادت‌ها"
          tab="habits"
          activeTab={activeTab}
          onChangeTab={onChangeTab}
          disabled={isGuest}
        />
        <TabButton
          icon="📅"
          label="امروز"
          tab="today"
          activeTab={activeTab}
          onChangeTab={onChangeTab}
          disabled={isGuest}
        />
      </View>
    </View>
  );
};
