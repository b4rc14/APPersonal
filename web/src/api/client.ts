import type { Project, Subtask, TaskDetail, TaskSummary } from '@appersonal/shared';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`/api${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options?.headers },
  });

  if (!response.ok) {
    // TODO (6b): SUSTITUYE la línea "throw new Error(...)" de abajo por estas dos.
    // Así, si la API responde con un error (p. ej. 400 "title is required"), el mensaje
    // que verás en la web es el de la API. .catch(() => null): por si la respuesta no trae JSON.
    //    const body = await response.json().catch(() => null);
    //    throw new Error(body?.error ?? `Error ${response.status} en ${path}`);
    throw new Error(`Error ${response.status} en ${path}`);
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

// TODO (6b): AÑADE estas funciones al final del archivo (POST = crear).
//
// Lo que hace falta para crear una tarea. Los opcionales llevan ?:
//    export type NewTaskInput = {
//      title: string;
//      dueDate: string;
//      projectId?: string;
//      description?: string;
//      submissionLink?: string;
//    };
//
//    export function createTask(input: NewTaskInput): Promise<TaskSummary> {
//      return request('/tasks', { method: 'POST', body: JSON.stringify(input) });
//    }
//
//    export function createProject(input: { name: string; color: string }): Promise<Project> {
//      return request('/projects', { method: 'POST', body: JSON.stringify(input) });
//    }
//
//    export function createSubtask(taskId: string, title: string): Promise<Subtask> {
//      return request(`/tasks/${taskId}/subtasks`, {
//        method: 'POST',
//        body: JSON.stringify({ title }),
//      });
//    }
