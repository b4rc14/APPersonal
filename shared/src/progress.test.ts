import { describe, expect, it } from 'vitest';
import type { Task } from './types';
import { calculateProgress, calculateTaskProgress } from './progress';

describe('calculateProgress', () => {
  it('should return 0 when there are no subtasks', () => {
    expect(calculateProgress([])).toBe(0);
  });

  it('should return 100 when all subtasks are completed', () => {
    const subtasks = [
      {
        id: '1',
        taskId: '1',
        title: 'Subtask 1',
        position: 1,
        weight: 1,
        completedAt: '2023-01-01',
      },
      {
        id: '2',
        taskId: '1',
        title: 'Subtask 2',
        position: 2,
        weight: 1,
        completedAt: '2023-01-01',
      },
    ];
    expect(calculateProgress(subtasks)).toBe(100);
  });

  it('should return 50 when half of the subtasks are completed', () => {
    const subtasks = [
      {
        id: '1',
        taskId: '1',
        title: 'Subtask 1',
        position: 1,
        weight: 1,
        completedAt: '2023-01-01',
      },
      { id: '2', taskId: '1', title: 'Subtask 2', position: 2, weight: 1, completedAt: undefined },
    ];
    expect(calculateProgress(subtasks)).toBe(50);
  });

  it('should return 0 when all subtasks are incomplete', () => {
    const subtasks = [
      { id: '1', taskId: '1', title: 'Subtask 1', position: 1, weight: 1, completedAt: undefined },
      { id: '2', taskId: '1', title: 'Subtask 2', position: 2, weight: 1, completedAt: undefined },
    ];
    expect(calculateProgress(subtasks)).toBe(0);
  });

  it('should return the correct progress when subtasks have different weights', () => {
    const subtasks = [
      {
        id: '1',
        taskId: '1',
        title: 'Subtask 1',
        position: 1,
        weight: 2,
        completedAt: '2023-01-01',
      },
      { id: '2', taskId: '1', title: 'Subtask 2', position: 2, weight: 1, completedAt: undefined },
    ];
    expect(calculateProgress(subtasks)).toBeCloseTo(66.67, 2);
  });
});

describe('calculateTaskProgress', () => {
  const task: Task = {
    id: 't1',
    ownerId: 'local-user',
    title: 'Tarea',
    creationDate: '2026-12-01T10:00:00.000Z',
    dueDate: '2026-12-15T10:00:00.000Z',
  };

  it('should return 0 for a pending task without subtasks', () => {
    expect(calculateTaskProgress(task, [])).toBe(0);
  });

  it('should return 100 for a completed task without subtasks', () => {
    expect(calculateTaskProgress({ ...task, completedAt: '2026-12-02T10:00:00.000Z' }, [])).toBe(
      100,
    );
  });

  it('should use the subtasks when there are any', () => {
    const subtasks = [
      { id: '1', taskId: 't1', title: 'A', position: 0, completedAt: '2026-12-02T10:00:00.000Z' },
      { id: '2', taskId: 't1', title: 'B', position: 1 },
    ];
    expect(calculateTaskProgress(task, subtasks)).toBe(50);
  });
});
