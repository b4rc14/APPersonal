import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const databasePath = process.env.VITEST
  ? ':memory:'
  : (process.env.DATABASE_PATH ?? 'data/appersonal.db');

if (databasePath !== ':memory:') {
  mkdirSync(dirname(databasePath), { recursive: true });
}

export const db = new DatabaseSync(databasePath);

db.exec('PRAGMA foreign_keys = ON;');

db.exec(`
  CREATE TABLE IF NOT EXISTS projects (
    id       TEXT PRIMARY KEY,
    owner_id TEXT NOT NULL,
    name     TEXT NOT NULL,
    color    TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS tasks (
    id              TEXT PRIMARY KEY,
    owner_id        TEXT NOT NULL,
    title           TEXT NOT NULL,
    description     TEXT,
    project_id      TEXT REFERENCES projects(id) ON DELETE SET NULL,
    creation_date   TEXT NOT NULL,
    due_date        TEXT NOT NULL,
    submission_link TEXT,
    completed_at    TEXT
  );
  
  CREATE TABLE IF NOT EXISTS subtasks (
    id           TEXT PRIMARY KEY,
    task_id      TEXT NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
    title        TEXT NOT NULL,
    position     INTEGER NOT NULL,
    weight       REAL,
    completed_at TEXT
  );
`);

const taskColumns = db.prepare('PRAGMA table_info(tasks)').all() as { name: string }[];
if (!taskColumns.some((column) => column.name === 'completed_at')) {
  db.exec('ALTER TABLE tasks ADD COLUMN completed_at TEXT');
}
