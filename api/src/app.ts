import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import { APP_NAME } from '@appersonal/shared';
import { projectsRouter } from './routes/projects';
import { tasksRouter } from './routes/tasks';
import { subtasksRouter } from './routes/subtasks';

export function createApp() {
  const app = express();

  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', app: APP_NAME });
  });

  app.use('/api/projects', projectsRouter);
  app.use('/api/tasks', tasksRouter);
  app.use('/api/subtasks', subtasksRouter);

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error(err);
    const status = 'status' in err && typeof err.status === 'number' ? err.status : 500;
    res.status(status).json({ error: status === 500 ? 'Internal server error' : err.message });
  });
  return app;
}
