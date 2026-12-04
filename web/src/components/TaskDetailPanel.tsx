import type { Project, TaskDetail } from '@appersonal/shared';
import { formatFullDate, formatRemaining } from '../utils/dates';
import { AddSubtaskForm } from './AddSubtaskForm';

type TaskDetailPanelProps = {
  task: TaskDetail | null;
  project: Project | undefined;
  onToggleSubtask: (subtaskId: string, completed: boolean) => void;
  onAddSubtask: (title: string) => Promise<void>;
  onToggleTask: (taskId: string, completed: boolean) => void;
  onDeleteTask: (task: TaskDetail) => void;
  onDeleteSubtask: (subtaskId: string) => void;
};

export function TaskDetailPanel({
  task,
  project,
  onToggleSubtask,
  onAddSubtask,
  onToggleTask,
  onDeleteTask,
  onDeleteSubtask,
}: TaskDetailPanelProps) {
  if (!task) {
    return (
      <section className="task-detail task-detail--empty">
        <p>Selecciona una tarea para ver su detalle.</p>
      </section>
    );
  }

  const doneCount = task.subtasks.filter((subtask) => subtask.completedAt).length;
  const percent = Math.round(task.progress);
  const isDone = percent === 100;
  const hasSubtasks = task.subtasks.length > 0;

  return (
    <section className="task-detail" aria-label="Detalle de la tarea">
      <header className="task-detail__header">
        {project && (
          <span
            className="tag"
            style={{
              color: project.color,
              background: `color-mix(in srgb, ${project.color} 15%, transparent)`,
            }}
          >
            {project.name}
          </span>
        )}
        <h1 className="task-detail__title">{task.title}</h1>
        <p className="task-detail__meta">
          <span>
            Entrega <strong>{formatFullDate(task.dueDate)}</strong> ·{' '}
            {formatRemaining(task.dueDate)}
          </span>
          {task.submissionLink && (
            <a href={task.submissionLink} target="_blank" rel="noreferrer">
              Abrir entrega ↗
            </a>
          )}
        </p>
        <label className={isDone ? 'task-done is-done' : 'task-done'}>
          <input
            type="checkbox"
            checked={isDone}
            disabled={isDone && hasSubtasks}
            onChange={(event) => onToggleTask(task.id, event.target.checked)}
          />
          <span>{isDone ? 'Tarea completada' : 'Marcar como completada'}</span>
          {isDone && hasSubtasks && (
            <span className="task-done__hint">Para reabrirla, desmarca alguna subtarea</span>
          )}
        </label>
      </header>

      {task.description && <p className="task-detail__description">{task.description}</p>}

      <div className="card progress-card">
        <div className="progress-card__top">
          <span>Progreso</span>
          <strong>{percent}%</strong>
        </div>
        <div className="progress-bar">
          <div className="progress-bar__fill" style={{ width: `${percent}%` }} />
        </div>
      </div>

      <div className="subtasks">
        <h2 className="subtasks__title">
          Subtareas · {doneCount} de {task.subtasks.length}
        </h2>

        {task.subtasks.length === 0 && <p className="empty">Esta tarea aún no tiene subtareas.</p>}

        <ul className="subtasks__list">
          {task.subtasks.map((subtask) => (
            <li key={subtask.id}>
              <label className={subtask.completedAt ? 'subtask is-done' : 'subtask'}>
                <input
                  type="checkbox"
                  checked={Boolean(subtask.completedAt)}
                  onChange={(event) => onToggleSubtask(subtask.id, event.target.checked)}
                />
                <span className="subtask__title">{subtask.title}</span>
                {subtask.weight !== undefined && subtask.weight !== 1 && (
                  <span className="subtask__weight">peso {subtask.weight}</span>
                )}
              </label>
              <button
                type="button"
                className="icon-button"
                aria-label={`Eliminar la subtarea ${subtask.title}`}
                onClick={() => onDeleteSubtask(subtask.id)}
              >
                ×
              </button>
            </li>
          ))}
        </ul>

        <AddSubtaskForm key={task.id} onAdd={onAddSubtask} />
      </div>
      <button
        type="button"
        className="button button--danger-ghost"
        onClick={() => onDeleteTask(task)}
      >
        Eliminar tarea
      </button>
    </section>
  );
}
