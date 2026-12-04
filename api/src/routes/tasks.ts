import { Router } from 'express';
import { calculateTaskProgress } from '@appersonal/shared';
import type { Task, TaskDetail, TaskSummary } from '@appersonal/shared';
import { getCurrentUserId } from '../auth';
import { findProjectById } from '../repositories/projectRepository';
import {
  completeAllSubtasks,
  createSubtask,
  findSubtasksByTask,
} from '../repositories/subtaskRepository';
import {
  createTask,
  deleteTask,
  findAllTasks,
  findTaskById,
  updateTask,
} from '../repositories/taskRepository';
import type { TaskChanges } from '../repositories/taskRepository';

export const tasksRouter = Router();

function isValidDate(value: unknown): value is string {
  return typeof value === 'string' && !Number.isNaN(Date.parse(value));
}

function toSummary(task: Task): TaskSummary {
  return { ...task, progress: calculateTaskProgress(task, findSubtasksByTask(task.id)) };
}

tasksRouter.get('/', (req, res) => {
  res.json(findAllTasks(getCurrentUserId(req)).map(toSummary));
});

tasksRouter.get('/:id', (req, res) => {
  const task = findTaskById(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });

  const detail: TaskDetail = {
    ...toSummary(task),
    subtasks: findSubtasksByTask(task.id),
  };
  res.json(detail);
});

tasksRouter.post('/', (req, res) => {
  const { title, description, projectId, dueDate, submissionLink } = req.body;

  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'title is required' });
  }
  if (!isValidDate(dueDate)) {
    return res.status(400).json({ error: 'dueDate must be a valid date' });
  }
  if (projectId !== undefined && (typeof projectId !== 'string' || !findProjectById(projectId))) {
    return res.status(400).json({ error: 'project not found' });
  }

  const task = createTask({
    ownerId: getCurrentUserId(req),
    title: title.trim(),
    description: typeof description === 'string' ? description : undefined,
    projectId,
    dueDate: new Date(dueDate).toISOString(),
    submissionLink: typeof submissionLink === 'string' ? submissionLink : undefined,
  });
  res.status(201).json(toSummary(task));
});

tasksRouter.patch('/:id', (req, res) => {
  const { title, description, projectId, dueDate, submissionLink, completed } = req.body;
  const changes: TaskChanges = {};

  if (typeof title === 'string' && title.trim() !== '') changes.title = title.trim();
  if (typeof description === 'string') changes.description = description;
  if (typeof submissionLink === 'string') changes.submissionLink = submissionLink;

  if (dueDate !== undefined) {
    if (!isValidDate(dueDate)) {
      return res.status(400).json({ error: 'dueDate must be a valid date' });
    }
    changes.dueDate = new Date(dueDate).toISOString();
  }

  if (projectId === null) {
    changes.projectId = undefined;
  } else if (typeof projectId === 'string') {
    if (!findProjectById(projectId)) {
      return res.status(400).json({ error: 'project not found' });
    }
    changes.projectId = projectId;
  }

  const now = new Date().toISOString();
  if (completed === true) changes.completedAt = now;
  if (completed === false) changes.completedAt = undefined;
  const task = updateTask(req.params.id, changes);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  if (completed === true) completeAllSubtasks(task.id, now);
  res.json(toSummary(task));
});

tasksRouter.delete('/:id', (req, res) => {
  const isDeleted = deleteTask(req.params.id);
  if (!isDeleted) return res.status(404).json({ error: 'Task not found' });
  res.status(204).end();
});

tasksRouter.post('/:id/subtasks', (req, res) => {
  if (!findTaskById(req.params.id)) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const { title, weight } = req.body;
  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'title is required' });
  }
  if (weight !== undefined && (typeof weight !== 'number' || weight <= 0)) {
    return res.status(400).json({ error: 'weight must be a positive number' });
  }

  const subtask = createSubtask({ taskId: req.params.id, title: title.trim(), weight });
  res.status(201).json(subtask);
});
