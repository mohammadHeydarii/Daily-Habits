import React, { useState } from 'react';
import { View, Alert } from 'react-native';

import { DashboardScreen } from '@/features/dashboard/screens/DashboardScreen';
import { HabitListScreen } from '@/features/habits/screens/HabitListScreen';
import { TodayScreen } from '@/features/tracking/screens/TodayScreen';

import { useHabitStore } from '@/features/habits/store/habitStore';
import { useTrackingStore } from '@/features/tracking/store/trackingStore';
import { syncMock } from '@/shared/lib/syncMock';
import type { TabKey } from '@/shared/types/navigation';

import { AppHeader } from '@/components/layout/AppHeader';
import { BottomTabBar } from '@/components/layout/BottomTabBar';
import { QuickActionsSheet } from '@/components/layout/QuickActionsSheet';
import { useAuthStore } from '@/shared/store/authStore';

export const MainApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('dashboard');
  const [menuSheetVisible, setMenuSheetVisible] = useState(false);
  const [syncLoading, setSyncLoading] = useState(false);

  const resetHabits = useHabitStore((s) => s.resetAll);
  const resetTracking = useTrackingStore((s) => s.resetAll);

  const mode = useAuthStore((s) => s.mode);
  const setMode = useAuthStore((s) => s.setMode);
  const isGuest = mode === 'GUEST';

  const baseHeaderTitle =
    activeTab === 'dashboard'
      ? 'داشبورد'
      : activeTab === 'habits'
      ? 'عادت‌ها'
      : 'امروز';

  const headerTitle = isGuest
    ? `${baseHeaderTitle} – مهمان`
    : baseHeaderTitle;

  const renderContent = () => {
    if (isGuest) {
      return <DashboardScreen />;
    }

    switch (activeTab) {
      case 'dashboard':
        return <DashboardScreen />;
      case 'habits':
        return <HabitListScreen />;
      case 'today':
        return <TodayScreen />;
      default:
        return null;
    }
  };

  const handleOpenMenuSheet = () => {
    setMenuSheetVisible(true);
  };

  const handleCloseMenuSheet = () => {
    setMenuSheetVisible(false);
  };

  const handleResetData = () => {
    resetHabits();
    resetTracking();
    setMenuSheetVisible(false);
    Alert.alert('ریست داده‌ها', 'همه‌ی عادت‌ها و لاگ‌ها ریست شدند.');
  };

  const handleSyncNow = async () => {
    try {
      setSyncLoading(true);
      await syncMock();
      setMenuSheetVisible(false);
      Alert.alert('Sync', 'همگام‌سازی Mock با موفقیت انجام شد.');
    } catch (e) {
      Alert.alert(
        'خطا در Sync',
        'در هنگام همگام‌سازی Mock خطایی رخ داد.'
      );
    } finally {
      setSyncLoading(false);
    }
  };

  const handleChangeTab = (tab: TabKey) => {
    if (isGuest && tab !== 'dashboard') {
      return;
    }
    setActiveTab(tab);
  };

  const handleBackToModeSelection = () => {
    setMode('UNSET');
  };

  return (
    <View className="flex-1 bg-brand-background">
      <AppHeader
        title={headerTitle}
        isGuest={isGuest}
        onPressMenu={handleOpenMenuSheet}
      />

      <View className="flex-1">{renderContent()}</View>

      <BottomTabBar
        activeTab={activeTab}
        onChangeTab={handleChangeTab}
        isGuest={isGuest}
      />

      <QuickActionsSheet
        visible={menuSheetVisible}
        onClose={handleCloseMenuSheet}
        onResetData={handleResetData}
        onSync={handleSyncNow}
        syncLoading={syncLoading}
        onBackToModeSelection={handleBackToModeSelection}
      />
    </View>
  );
};
