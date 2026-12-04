import type { Project, Subtask, TaskDetail, TaskSummary } from '@appersonal/shared';

const API_URL = process.env.APPERSONAL_API_URL ?? 'http://localhost:3000/api';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    throw new Error(
      `No se puede conectar con la API de APPersonal en ${API_URL}. ¿Está arrancada (npm run dev:api)?`,
    );
  }

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error ?? `La API ha respondido con el error ${response.status}`);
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

export function createTask(input: {
  title: string;
  dueDate: string;
  projectId?: string;
  description?: string;
  submissionLink?: string;
}): Promise<TaskSummary> {
  return request('/tasks', { method: 'POST', body: JSON.stringify(input) });
}

export function createSubtask(taskId: string, title: string, weight?: number): Promise<Subtask> {
  return request(`/tasks/${taskId}/subtasks`, {
    method: 'POST',
    body: JSON.stringify({ title, weight }),
  });
}

export function setSubtaskCompleted(id: string, completed: boolean): Promise<Subtask> {
  return request(`/subtasks/${id}`, { method: 'PATCH', body: JSON.stringify({ completed }) });
}

export function setTaskCompleted(id: string, completed: boolean): Promise<TaskSummary> {
  return request(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify({ completed }) });
}
