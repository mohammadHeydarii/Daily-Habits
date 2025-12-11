export type HabitId = string;
export type ISODate = string;

export type HabitKind = 'PRESET' | 'CUSTOM';

export interface Habit {
  id: HabitId;
  kind: HabitKind;
  title: string;
  description?: string;
  target?: number;
  unit?: string;
  isActive: boolean;
  createdAt: ISODate;
}

export type DailyStatusType = 'DONE' | 'NOT_DONE' | 'PARTIAL';

export interface HabitDailyEntry {
  id: string;
  habitId: HabitId;
  date: ISODate;
  status: DailyStatusType;
  value?: number | null;
  createdAt: ISODate;
}
