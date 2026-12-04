import type { Project, Subtask, TaskDetail, TaskSummary } from '@appersonal/shared';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`/api${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options?.headers },
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.error ?? `Error ${response.status} en ${path}`);
  }
  if (response.status === 204) {
    return undefined as T;
  }
  return (await response.json()) as T;
}

export function getProjects(): Promise<Project[]> {
  return request('/projects');
}

export function getTasks(): Promise<TaskSummary[]> {
  return request('/tasks');
}

export function getTask(id: string): Promise<TaskDetail> {
  return request(`/tasks/${id}`);
}

export function setSubtaskCompleted(id: string, completed: boolean): Promise<Subtask> {
  return request(`/subtasks/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ completed }),
  });
}

export type NewTaskInput = {
  title: string;
  dueDate: string;
  projectId?: string;
  description?: string;
  submissionLink?: string;
};

export function createTask(input: NewTaskInput): Promise<TaskSummary> {
  return request('/tasks', { method: 'POST', body: JSON.stringify(input) });
}

export function createProject(input: { name: string; color: string }): Promise<Project> {
  return request('/projects', { method: 'POST', body: JSON.stringify(input) });
}

export function createSubtask(taskId: string, title: string): Promise<Subtask> {
  return request(`/tasks/${taskId}/subtasks`, {
    method: 'POST',
    body: JSON.stringify({ title }),
  });
}

export function setTaskCompleted(id: string, completed: boolean): Promise<TaskSummary> {
  return request(`/tasks/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ completed }),
  });
}

export function deleteTask(id: string): Promise<void> {
  return request(`/tasks/${id}`, { method: 'DELETE' });
}

export function deleteProject(id: string): Promise<void> {
  return request(`/projects/${id}`, { method: 'DELETE' });
}

export function deleteSubtask(id: string): Promise<void> {
  return request(`/subtasks/${id}`, { method: 'DELETE' });
}
