import { useState } from 'react';
import type { FormEvent } from 'react';
import type { Project, TaskSummary } from '@appersonal/shared';
import { createTask } from '../api/client';
import { Modal } from './Modal';

type NewTaskFormProps = {
  projects: Project[];
  defaultProjectId: string | null;
  onCreated: (task: TaskSummary) => void;
  onCancel: () => void;
};

export function NewTaskForm({ projects, defaultProjectId, onCreated, onCancel }: NewTaskFormProps) {
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [projectId, setProjectId] = useState(defaultProjectId ?? '');
  const [submissionLink, setSubmissionLink] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const task = await createTask({
        title,
        dueDate: new Date(dueDate).toISOString(),
        projectId: projectId || undefined,
        submissionLink: submissionLink || undefined,
        description: description || undefined,
      });
      onCreated(task);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se ha podido crear la tarea.');
      setSaving(false);
    }
  }

  return (
    <Modal title="Nueva tarea" onClose={onCancel}>
      <form className="form" onSubmit={handleSubmit}>
        <label className="field">
          <span className="field__label">Título</span>
          <input required value={title} onChange={(event) => setTitle(event.target.value)} />
        </label>

        <div className="form__row">
          <label className="field">
            <span className="field__label">Fecha de entrega</span>
            <input
              type="datetime-local"
              required
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
            />
          </label>
          <label className="field">
            <span className="field__label">Proyecto</span>
            <select value={projectId} onChange={(event) => setProjectId(event.target.value)}>
              <option value="">Sin proyecto</option>
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="field">
          <span className="field__label">Enlace de entrega (opcional)</span>
          <input
            type="url"
            placeholder="https://"
            value={submissionLink}
            onChange={(event) => setSubmissionLink(event.target.value)}
          />
        </label>

        <label className="field">
          <span className="field__label">Descripción (opcional)</span>
          <textarea
            rows={3}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </label>

        {error && (
          <p className="form__error" role="alert">
            {error}
          </p>
        )}

        <div className="form__actions">
          <button type="button" className="button button--ghost" onClick={onCancel}>
            Cancelar
          </button>
          <button type="submit" className="button button--primary" disabled={saving}>
            {saving ? 'Creando…' : 'Crear tarea'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
