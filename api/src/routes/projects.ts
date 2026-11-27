import { Router } from 'express';
import { getCurrentUserId } from '../auth';
import {
  createProject,
  deleteProject,
  findAllProjects,
  findProjectById,
  updateProject,
} from '../repositories/projectRepository';
import { unassignProject } from '../repositories/taskRepository';

export const projectsRouter = Router();
const DEFAULT_COLOR = '#6366f1';

projectsRouter.get('/', (req, res) => {
  res.json(findAllProjects(getCurrentUserId(req)));
});

projectsRouter.get('/:id', (req, res) => {
  const project = findProjectById(req.params.id);
  if (!project) return res.status(404).json({ error: 'Project not found' });
  res.json(project);
});

projectsRouter.post('/', (req, res) => {
  const { name, color } = req.body;

  if (typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ error: 'name is required' });
  }
  const project = createProject({
    ownerId: getCurrentUserId(req),
    name: name.trim(),
    color: typeof color === 'string' ? color : DEFAULT_COLOR,
  });
  res.status(201).json(project);
});

projectsRouter.patch('/:id', (req, res) => {
  const { name, color } = req.body;
  const changes: { name?: string; color?: string } = {};

  if (typeof name === 'string') changes.name = name.trim();
  if (typeof color === 'string') changes.color = color;

  const project = updateProject(req.params.id, changes);
  if (!project) return res.status(404).json({ error: 'Project not found' });
  res.json(project);
});

projectsRouter.delete('/:id', (req, res) => {
  const isDeleted = deleteProject(req.params.id);
  if (!isDeleted) return res.status(404).json({ error: 'Project not found' });
  unassignProject(req.params.id);
  res.status(204).end();
});
