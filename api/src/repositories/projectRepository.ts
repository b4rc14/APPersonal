import type { Project } from '@appersonal/shared';
import { db } from '../db';

type ProjectRow = {
  id: string;
  owner_id: string;
  name: string;
  color: string;
};

function toProject(row: ProjectRow): Project {
  return { id: row.id, ownerId: row.owner_id, name: row.name, color: row.color };
}

export function findAllProjects(ownerId: string): Project[] {
  const rows = db
    .prepare('SELECT * FROM projects WHERE owner_id = ? ORDER BY name')
    .all(ownerId) as ProjectRow[];
  return rows.map(toProject);
}

export function findProjectById(id: string): Project | undefined {
  const row = db.prepare('SELECT * FROM projects WHERE id = ?').get(id) as ProjectRow | undefined;
  return row ? toProject(row) : undefined;
}

export function createProject(data: { ownerId: string; name: string; color: string }): Project {
  const project: Project = { ...data, id: crypto.randomUUID() };
  db.prepare('INSERT INTO projects (id, owner_id, name, color) VALUES (?, ?, ?, ?)').run(
    project.id,
    project.ownerId,
    project.name,
    project.color,
  );
  return project;
}

export function updateProject(
  id: string,
  changes: { name?: string; color?: string },
): Project | undefined {
  const oldProject = findProjectById(id);
  if (!oldProject) return undefined;

  const updatedProject: Project = { ...oldProject, ...changes };
  db.prepare('UPDATE projects SET name = ?, color = ? WHERE id = ?').run(
    updatedProject.name,
    updatedProject.color,
    id,
  );
  return updatedProject;
}

export function deleteProject(id: string): boolean {
  const result = db.prepare('DELETE FROM projects WHERE id = ?').run(id);
  return result.changes > 0;
}
