import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import { APP_NAME } from '@appersonal/shared';
import { projectsRouter } from './routes/projects';

export function createApp() {
  const app = express();

  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', app: APP_NAME });
  });

  app.use('/api/projects', projectsRouter);

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  });
  return app;
}
