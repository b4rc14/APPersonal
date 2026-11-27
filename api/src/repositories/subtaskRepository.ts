import type { Subtask } from '@appersonal/shared';
const subtasks: Subtask[] = [];

export function findSubtasksByTask(taskId: string): Subtask[] {
  return subtasks
    .filter((subtask) => subtask.taskId === taskId)
    .sort((a, b) => a.position - b.position);
}

export function findSubtaskById(id: string): Subtask | undefined {
  return subtasks.find((subtask) => subtask.id === id);
}

export function createSubtask(data: { taskId: string; title: string; weight?: number }): Subtask {
  const subtask: Subtask = {
    id: crypto.randomUUID(),
    taskId: data.taskId,
    title: data.title,
    position: findSubtasksByTask(data.taskId).length,
    weight: data.weight,
  };
  subtasks.push(subtask);
  return subtask;
}

export function updateSubtask(
  id: string,
  changes: { title?: string; weight?: number; completedAt?: string },
): Subtask | undefined {
  const index = subtasks.findIndex((subtask) => subtask.id === id);
  const oldSubtask = subtasks[index];
  if (!oldSubtask) return undefined;

  const updatedSubtask: Subtask = { ...oldSubtask, ...changes };
  subtasks[index] = updatedSubtask;
  return updatedSubtask;
}

export function deleteSubtask(id: string): boolean {
  const index = subtasks.findIndex((subtask) => subtask.id === id);
  if (index === -1) return false;
  subtasks.splice(index, 1);
  return true;
}

export function deleteSubtasksByTask(taskId: string): void {
  for (let i = subtasks.length - 1; i >= 0; i--) {
    if (subtasks[i]?.taskId === taskId) subtasks.splice(i, 1);
  }
}
