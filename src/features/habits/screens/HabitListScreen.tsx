import React, { useState } from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';

import { useHabitStore } from '@/features/habits/store/habitStore';
import { useTrackingStore } from '@/features/tracking/store/trackingStore';
import type { Habit } from '@/shared/types/habit';

import { HabitListItem } from '@/features/habits/components/HabitListItem';
import { HabitModal } from '@/features/habits/components/HabitModal';

type Mode = 'create' | 'edit';

export const HabitListScreen: React.FC = () => {
  const habits = useHabitStore((s) => s.habits);
  const addHabit = useHabitStore((s) => s.addHabit);
  const updateHabit = useHabitStore((s) => s.updateHabit);
  const deleteHabit = useHabitStore((s) => s.deleteHabit);

  const removeEntriesForHabit = useTrackingStore(
    (s) => s.removeEntriesForHabit
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mode, setMode] = useState<Mode>('create');
  const [editingHabit, setEditingHabit] = useState<Habit | null>(
    null
  );

  const [title, setTitle] = useState('');
  const [target, setTarget] = useState('');
  const [description, setDescription] = useState('');

  const openCreateModal = () => {
    setMode('create');
    setEditingHabit(null);
    setTitle('');
    setTarget('');
    setDescription('');
    setIsModalOpen(true);
  };

  const openEditModal = (habit: Habit) => {
    setMode('edit');
    setEditingHabit(habit);
    setTitle(habit.title);
    setTarget(habit.target != null ? String(habit.target) : '');
    setDescription(habit.description ?? '');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingHabit(null);
    setTitle('');
    setTarget('');
    setDescription('');
  };

  const handleSubmit = () => {
    if (!title.trim()) return;

    const numericTarget =
      target.trim().length > 0 ? Number(target) : undefined;
    const safeTarget =
      numericTarget != null && !Number.isNaN(numericTarget)
        ? numericTarget
        : undefined;

    if (mode === 'create') {
      addHabit({
        title: title.trim(),
        description: description.trim() || undefined,
        target: safeTarget,
      });
    } else if (mode === 'edit' && editingHabit) {
      updateHabit(editingHabit.id, {
        title: title.trim(),
        description: description.trim() || undefined,
        target: safeTarget,
      });
    }

    closeModal();
  };

  const handleDelete = (habit: Habit) => {
    if (habit.kind !== 'CUSTOM') return;

    deleteHabit(habit.id);
    removeEntriesForHabit(habit.id);
  };

  const renderItem = ({ item }: { item: Habit }) => (
    <HabitListItem
      habit={item}
      onEdit={() => openEditModal(item)}
      onDelete={
        item.kind === 'CUSTOM' ? () => handleDelete(item) : undefined
      }
    />
  );

  return (
    <View className="flex-1 bg-brand-background pb-24">
      <Pressable
        className="mx-4 my-3 py-3 rounded-xl bg-brand-primary items-center"
        onPress={openCreateModal}
      >
        <Text className="font-iran text-white text-sm font-semibold">
          + افزودن عادت جدید
        </Text>
      </Pressable>

      <FlatList
        data={habits}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingBottom: 16,
        }}
      />

      <HabitModal
        visible={isModalOpen}
        mode={mode}
        title={title}
        description={description}
        target={target}
        onChangeTitle={setTitle}
        onChangeDescription={setDescription}
        onChangeTarget={setTarget}
        onCancel={closeModal}
        onSubmit={handleSubmit}
      />
    </View>
  );
};
