import type { Task } from '@appersonal/shared';
import { db } from '../db';

export type TaskChanges = Partial<
  Pick<Task, 'title' | 'description' | 'projectId' | 'dueDate' | 'submissionLink' | 'completedAt'>
>;

type TaskRow = {
  id: string;
  owner_id: string;
  title: string;
  description: string | null;
  project_id: string | null;
  creation_date: string;
  due_date: string;
  submission_link: string | null;
  completed_at: string | null;
};

function toTask(row: TaskRow): Task {
  return {
    id: row.id,
    ownerId: row.owner_id,
    title: row.title,
    description: row.description ?? undefined,
    projectId: row.project_id ?? undefined,
    creationDate: row.creation_date,
    dueDate: row.due_date,
    submissionLink: row.submission_link ?? undefined,
    completedAt: row.completed_at ?? undefined,
  };
}

export function findAllTasks(ownerId: string): Task[] {
  const rows = db
    .prepare('SELECT * FROM tasks WHERE owner_id = ? ORDER BY due_date')
    .all(ownerId) as TaskRow[];
  return rows.map(toTask);
}

export function findTaskById(id: string): Task | undefined {
  const row = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id) as TaskRow | undefined;
  return row ? toTask(row) : undefined;
}

export function createTask(data: Omit<Task, 'id' | 'creationDate'>): Task {
  const task: Task = {
    ...data,
    id: crypto.randomUUID(),
    creationDate: new Date().toISOString(),
  };
  db.prepare(
    `INSERT INTO tasks
       (id, owner_id, title, description, project_id, creation_date, due_date, submission_link)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    task.id,
    task.ownerId,
    task.title,
    task.description ?? null,
    task.projectId ?? null,
    task.creationDate,
    task.dueDate,
    task.submissionLink ?? null,
  );
  return task;
}

export function updateTask(id: string, changes: TaskChanges): Task | undefined {
  const oldTask = findTaskById(id);
  if (!oldTask) return undefined;

  const updatedTask: Task = { ...oldTask, ...changes };
  db.prepare(
    `UPDATE tasks
     SET title = ?, description = ?, project_id = ?, due_date = ?, submission_link = ?, completed_at = ?
     WHERE id = ?`,
  ).run(
    updatedTask.title,
    updatedTask.description ?? null,
    updatedTask.projectId ?? null,
    updatedTask.dueDate,
    updatedTask.submissionLink ?? null,
    updatedTask.completedAt ?? null,
    id,
  );
  return updatedTask;
}

export function deleteTask(id: string): boolean {
  const result = db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
  return result.changes > 0;
}
