import AsyncStorage from '@react-native-async-storage/async-storage';
import { useHabitStore } from '@/features/habits/store/habitStore';
import { useTrackingStore } from '@/features/tracking/store/trackingStore';
import type { Habit, HabitDailyEntry } from '@/shared/types/habit';
import type { SyncMetadata } from '@/shared/types/sync';
import { nowISODateTime } from '@/shared/lib/date';
import { useSyncMetaStore } from '@/shared/store/syncMetaStore';

const MOCK_SERVER_KEY = 'mock-server-snapshot';
const SYNC_META_KEY = 'sync-metadata';

interface MockServerSnapshot {
  habits: Habit[];
  entries: HabitDailyEntry[];
  lastUpdatedAt: string;
}

export async function syncMock(): Promise<SyncMetadata> {
  const { habits: localHabits } = useHabitStore.getState();
  const { entries: localEntries } = useTrackingStore.getState();

  const raw = await AsyncStorage.getItem(MOCK_SERVER_KEY);
  let remote: MockServerSnapshot | null = null;
  if (raw) {
    try {
      remote = JSON.parse(raw) as MockServerSnapshot;
    } catch {
      remote = null;
    }
  }

  const remoteHabits = remote?.habits ?? [];
  const remoteEntries = remote?.entries ?? [];

  const mergedHabits = mergeHabits(remoteHabits, localHabits);

  const mergedEntries = mergeEntriesLWW(remoteEntries, localEntries);

  const now = nowISODateTime();

  const newSnapshot: MockServerSnapshot = {
    habits: mergedHabits,
    entries: mergedEntries,
    lastUpdatedAt: now,
  };

  await AsyncStorage.setItem(
    MOCK_SERVER_KEY,
    JSON.stringify(newSnapshot)
  );

  useHabitStore.setState({ habits: mergedHabits });
  useTrackingStore.setState({ entries: mergedEntries });

  const meta: SyncMetadata = {
    lastSyncedAt: now,
  };
  await AsyncStorage.setItem(SYNC_META_KEY, JSON.stringify(meta));
  useSyncMetaStore.getState().setLastSyncedAt(meta.lastSyncedAt);

  return meta;
}

export async function getSyncMetadata(): Promise<SyncMetadata> {
  const raw = await AsyncStorage.getItem(SYNC_META_KEY);
  if (!raw) {
    return { lastSyncedAt: null };
  }
  try {
    const meta = JSON.parse(raw) as SyncMetadata;
    useSyncMetaStore.getState().setLastSyncedAt(meta.lastSyncedAt);
    return meta;
  } catch {
    return { lastSyncedAt: null };
  }
}

function mergeHabits(remote: Habit[], local: Habit[]): Habit[] {
  const byId = new Map<string, Habit>();

  for (const h of remote) {
    byId.set(h.id, h);
  }

  for (const h of local) {
    byId.set(h.id, h);
  }

  return Array.from(byId.values());
}

function mergeEntriesLWW(
  remote: HabitDailyEntry[],
  local: HabitDailyEntry[]
): HabitDailyEntry[] {
  const grouped = new Map<string, HabitDailyEntry>();

  const all = [...remote, ...local];

  for (const entry of all) {
    const key = `${entry.habitId}-${entry.date}`;
    const existing = grouped.get(key);

    if (!existing) {
      grouped.set(key, entry);
      continue;
    }

    const prevCreated = existing.createdAt ?? '';
    const currentCreated = entry.createdAt ?? '';

    if (currentCreated > prevCreated) {
      grouped.set(key, entry);
    }
  }

  return Array.from(grouped.values());
}
