import React, {
  useMemo,
  useEffect,
  useCallback,
  useState,
} from 'react';
import {
  View,
  ScrollView,
  Modal,
  Text,
  Pressable,
} from 'react-native';

import { useHabitStore } from '@/features/habits/store/habitStore';
import { useTrackingStore } from '@/features/tracking/store/trackingStore';

import { todayISO, lastNDaysISO } from '@/shared/lib/date';
import { calculateDailyCompletionPercentage } from '@/features/tracking/lib/progress';
import { useSyncMetaStore } from '@/shared/store/syncMetaStore';
import { getSyncMetadata } from '@/shared/lib/syncMock';

import { WeeklyProgressChart } from '@/features/dashboard/components/WeeklyProgressChart';
import { DashboardSummaryCard } from '@/features/dashboard/components/DashboardSummaryCard';
import { HabitStreakList } from '@/features/dashboard/components/HabitStreakList';

interface ShareProgressModalProps {
  visible: boolean;
  onClose: () => void;
  shareText: string;
}

const ShareProgressModal: React.FC<ShareProgressModalProps> = ({
  visible,
  onClose,
  shareText,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-black/40 justify-center px-6">
        <View className="bg-white rounded-3xl p-4 border border-emerald-100">
          <View className="items-center mb-3">
            <View className="w-12 h-12 rounded-full bg-emerald-50 items-center justify-center mb-2">
              <Text className="text-2xl">📤</Text>
            </View>
            <Text className="font-iran text-emerald-900 text-base font-bold">
              اشتراک‌گذاری پیشرفت امروز
            </Text>
            <Text className="font-iran text-slate-500 text-[11px] mt-1 text-center leading-4"></Text>
          </View>

          <View className="bg-emerald-50 border border-emerald-100 rounded-2xl px-3 py-3 mb-3">
            <Text className="font-iran text-emerald-900 text-xs leading-5">
              {shareText}
            </Text>
          </View>

          <View className="flex-row justify-end mt-1 gap-2">
            <Pressable
              className="px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 ml-2"
              onPress={onClose}
            >
              <Text className="font-iran text-emerald-700 text-xs font-semibold">
                کپی متن
              </Text>
            </Pressable>

            <Pressable
              className="px-3 py-2 rounded-xl bg-emerald-500"
              onPress={onClose}
            >
              <Text className="font-iran text-white text-xs font-semibold">
                بستن
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export const DashboardScreen: React.FC = () => {
  const habits = useHabitStore((s) => s.habits);
  const entries = useTrackingStore((s) => s.entries);

  const lastSyncedAt = useSyncMetaStore((s) => s.lastSyncedAt);

  const [shareVisible, setShareVisible] = useState(false);

  useEffect(() => {
    getSyncMetadata().catch(() => {});
  }, []);

  const today = todayISO();

  const dailyPercent = useMemo(
    () => calculateDailyCompletionPercentage(habits, entries, today),
    [habits, entries, today]
  );

  const completedCount = useMemo(() => {
    if (!habits.length) return 0;
    return habits.filter((habit) => {
      const todaysEntries = entries.filter(
        (e) => e.habitId === habit.id && e.date === today
      );
      if (!todaysEntries.length) return false;
      const last = todaysEntries[todaysEntries.length - 1];

      if (habit.target == null) {
        return last.status === 'DONE';
      }

      if (last.status === 'DONE') return true;
      if (
        last.status === 'PARTIAL' &&
        typeof last.value === 'number'
      ) {
        return last.value >= habit.target;
      }
      return false;
    }).length;
  }, [habits, entries, today]);

  const last7DaysData = useMemo(() => {
    const days = lastNDaysISO(7);
    return days.map((date) => {
      const percent = calculateDailyCompletionPercentage(
        habits,
        entries,
        date
      );
      return {
        date,
        label: date.slice(5),
        value: isNaN(percent) ? 0 : percent,
      };
    });
  }, [habits, entries]);

  const safeDailyPercent = isNaN(dailyPercent) ? 0 : dailyPercent;

  const shareText = useMemo(() => {
    const percent = isNaN(dailyPercent)
      ? 0
      : Number(dailyPercent.toFixed(0));

    if (!habits.length) {
      return 'هنوز هیچ عادتی در اپ ردیاب سلامتی خودم تعریف نکرده‌ام.';
    }

    return `امروز ${completedCount} از ${habits.length} عادت سلامتی‌ام را کامل انجام دادم (${percent}٪). 🌿`;
  }, [dailyPercent, habits.length, completedCount]);

  const handleShare = useCallback(() => {
    setShareVisible(true);
  }, []);

  return (
    <View className="flex-1 bg-brand-background">
      <ScrollView
        className="flex-1 px-4 pt-3"
        contentContainerStyle={{ paddingBottom: 24 }}
      >
        <DashboardSummaryCard
          dailyPercent={safeDailyPercent}
          completedCount={completedCount}
          habitsCount={habits.length}
          lastSyncedAt={lastSyncedAt ?? null}
          onShare={handleShare}
        />

        <WeeklyProgressChart data={last7DaysData} />

        <HabitStreakList habits={habits} entries={entries} />
      </ScrollView>

      <ShareProgressModal
        visible={shareVisible}
        onClose={() => setShareVisible(false)}
        shareText={shareText}
      />
    </View>
  );
};
