import React from 'react';
import { View, Text } from 'react-native';

export interface WeeklyDataPoint {
  date: string;
  label: string;
  value: number;
}

interface WeeklyProgressChartProps {
  data: WeeklyDataPoint[];
}

export const WeeklyProgressChart: React.FC<
  WeeklyProgressChartProps
> = ({ data }) => {
  return (
    <View className="bg-white rounded-3xl p-4 border border-brand-primary/10 shadow-sm mb-4">
      <Text className="font-iran text-brand-text text-sm font-semibold mb-1">
        روند ۷ روز اخیر
      </Text>
      <Text className="font-iran text-slate-500 text-[11px] mb-5">
        درصد تکمیل عادت‌ها در هفت روز گذشته
      </Text>

      <View className="h-24 flex-row items-end justify-between">
        {data.map((item) => {
          const normalized = Math.max(0, Math.min(100, item.value));
          const minBarHeight = 6;
          const maxBarHeight = 40;
          const barHeight =
            minBarHeight +
            (normalized / 100) * (maxBarHeight - minBarHeight);

          return (
            <View key={item.date} className="items-center flex-1">
              <View className="w-1.5 bg-brand-primarySoft rounded-full h-full justify-end overflow-hidden">
                <View
                  style={{ height: barHeight }}
                  className="w-1.5 bg-brand-primary rounded-full"
                />
              </View>
              <Text className="font-iran text-slate-400 text-[9px] mt-1">
                {item.label}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};
