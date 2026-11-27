import type { Task } from '@appersonal/shared';
import { deleteSubtasksByTask } from './subtaskRepository';

const tasks: Task[] = [];
export type TaskChanges = Partial<
  Pick<Task, 'title' | 'description' | 'projectId' | 'dueDate' | 'submissionLink'>
>;

export function findAllTasks(ownerId: string): Task[] {
  return tasks
    .filter((task) => task.ownerId === ownerId)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
}

export function findTaskById(id: string): Task | undefined {
  return tasks.find((task) => task.id === id);
}

export function createTask(data: Omit<Task, 'id' | 'creationDate'>): Task {
  const task: Task = {
    ...data,
    id: crypto.randomUUID(),
    creationDate: new Date().toISOString(),
  };
  tasks.push(task);
  return task;
}

export function updateTask(id: string, changes: TaskChanges): Task | undefined {
  const index = tasks.findIndex((task) => task.id === id);
  const oldTask = tasks[index];
  if (!oldTask) return undefined;

  const updatedTask: Task = { ...oldTask, ...changes };
  tasks[index] = updatedTask;
  return updatedTask;
}

export function deleteTask(id: string): boolean {
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return false;
  tasks.splice(index, 1);
  deleteSubtasksByTask(id);
  return true;
}

export function unassignProject(projectId: string): void {
  for (const task of tasks) {
    if (task.projectId === projectId) task.projectId = undefined;
  }
}
