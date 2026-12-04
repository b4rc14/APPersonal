import type { Subtask } from '@appersonal/shared';
import { db } from '../db';

type SubtaskRow = {
  id: string;
  task_id: string;
  title: string;
  position: number;
  weight: number | null;
  completed_at: string | null;
};

function toSubtask(row: SubtaskRow): Subtask {
  return {
    id: row.id,
    taskId: row.task_id,
    title: row.title,
    position: row.position,
    weight: row.weight ?? undefined,
    completedAt: row.completed_at ?? undefined,
  };
}

export function findSubtasksByTask(taskId: string): Subtask[] {
  const rows = db
    .prepare('SELECT * FROM subtasks WHERE task_id = ? ORDER BY position')
    .all(taskId) as SubtaskRow[];
  return rows.map(toSubtask);
}

export function findSubtaskById(id: string): Subtask | undefined {
  const row = db.prepare('SELECT * FROM subtasks WHERE id = ?').get(id) as SubtaskRow | undefined;
  return row ? toSubtask(row) : undefined;
}

export function createSubtask(data: { taskId: string; title: string; weight?: number }): Subtask {
  const subtask: Subtask = {
    id: crypto.randomUUID(),
    taskId: data.taskId,
    title: data.title,
    position: findSubtasksByTask(data.taskId).length,
    weight: data.weight,
  };
  db.prepare(
    'INSERT INTO subtasks (id, task_id, title, position, weight) VALUES (?, ?, ?, ?, ?)',
  ).run(subtask.id, subtask.taskId, subtask.title, subtask.position, subtask.weight ?? null);
  return subtask;
}

export function updateSubtask(
  id: string,
  changes: { title?: string; weight?: number; completedAt?: string },
): Subtask | undefined {
  const oldSubtask = findSubtaskById(id);
  if (!oldSubtask) return undefined;

  const updatedSubtask: Subtask = { ...oldSubtask, ...changes };
  db.prepare('UPDATE subtasks SET title = ?, weight = ?, completed_at = ? WHERE id = ?').run(
    updatedSubtask.title,
    updatedSubtask.weight ?? null,
    updatedSubtask.completedAt ?? null,
    id,
  );
  return updatedSubtask;
}

export function deleteSubtask(id: string): boolean {
  const result = db.prepare('DELETE FROM subtasks WHERE id = ?').run(id);
  return result.changes > 0;
}

export function completeAllSubtasks(taskId: string, completedAt: string): void {
  db.prepare('UPDATE subtasks SET completed_at = ? WHERE task_id = ? AND completed_at IS NULL').run(
    completedAt,
    taskId,
  );
}
