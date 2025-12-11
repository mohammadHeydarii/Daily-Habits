import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { DonutProgress } from './DonutProgress';
import { formatJalaliDateTime } from '@/shared/lib/jalali';

interface DashboardSummaryCardProps {
  dailyPercent: number;
  completedCount: number;
  habitsCount: number;
  lastSyncedAt: string | null;
  onShare: () => void;
}

export const DashboardSummaryCard: React.FC<
  DashboardSummaryCardProps
> = ({
  dailyPercent,
  completedCount,
  habitsCount,
  lastSyncedAt,
  onShare,
}) => {
  const donutValue = isNaN(dailyPercent) ? 0 : dailyPercent;
  const displayPercent = isNaN(donutValue)
    ? '0%'
    : `${donutValue.toFixed(0)}%`;

  return (
    <View className="bg-white rounded-3xl p-4 border border-brand-primary/10 shadow-sm mb-4">
      <View className="flex-row items-center justify-between mb-3">
        <View className="flex-1 mr-4">
          <Text className="font-iran text-slate-500 text-xs">
            پیشرفت امروز
          </Text>
          <Text className="text-brand-text text-3xl font-extrabold mt-1">
            {displayPercent}
          </Text>
          <Text className="font-iran text-slate-500 text-[11px] mt-1">
            {habitsCount
              ? `از ${habitsCount} عادت، ${completedCount} مورد کامل شده`
              : 'هنوز عادتی تعریف نکردی'}
          </Text>
        </View>

        <View className="w-[72px] h-[72px] items-center justify-center">
          <DonutProgress percent={donutValue} />
          <View className="absolute items-center justify-center">
            <Text className="font-iran text-brand-text text-xs font-bold">
              {displayPercent}
            </Text>
          </View>
        </View>
      </View>

      <View className="mt-2 rounded-2xl bg-brand-primarySoft px-3 py-2 flex-row items-center justify-between">
        <View>
          <Text className="font-iran text-brand-text text-xs font-semibold">
            تعداد تکمیل عادت‌ها
          </Text>
          <Text className="font-iran text-slate-500 text-[11px] mt-0.5">
            چند عادت امروز به طور کامل انجام شده است
          </Text>
        </View>
        <Text className="font-iran text-brand-primary text-xl font-bold">
          {completedCount}
        </Text>
      </View>

      <View className="mt-3 flex-row items-center justify-between">
        <Pressable
          onPress={onShare}
          className="flex-row items-center"
        >
          <Text className="font-iran text-brand-primary text-xs font-semibold">
            اشتراک‌گذاری پیشرفت امروز
          </Text>
          <Text className="ml-1 font-iran text-brand-primary text-sm">
            📤
          </Text>
        </Pressable>

        {lastSyncedAt && (
          <View className="items-end">
            <Text className="text-slate-400 text-[10px] font-iran text-right">
              آخرین همگام‌سازی: {formatJalaliDateTime(lastSyncedAt)}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};
