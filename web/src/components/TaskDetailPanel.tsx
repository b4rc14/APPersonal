import type { Project, TaskDetail } from '@appersonal/shared';
import { formatFullDate, formatRemaining } from '../utils/dates';
// TODO (6b): AÑADE este import:
//    import { AddSubtaskForm } from './AddSubtaskForm';

type TaskDetailPanelProps = {
  task: TaskDetail | null;
  project: Project | undefined;
  onToggleSubtask: (subtaskId: string, completed: boolean) => void;
  // TODO (6b): AÑADE esta prop (Promise<void> porque App espera a que se guarde):
  //    onAddSubtask: (title: string) => Promise<void>;
};

// TODO (6b): AÑADE onAddSubtask a la lista de la línea de abajo:
//    { task, project, onToggleSubtask, onAddSubtask }
export function TaskDetailPanel({ task, project, onToggleSubtask }: TaskDetailPanelProps) {
  if (!task) {
    return (
      <section className="task-detail task-detail--empty">
        <p>Selecciona una tarea para ver su detalle.</p>
      </section>
    );
  }

  const doneCount = task.subtasks.filter((subtask) => subtask.completedAt).length;
  const percent = Math.round(task.progress);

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
            </li>
          ))}
        </ul>

        {/* TODO (6b): SUSTITUYE el botón desactivado de abajo (las 3 líneas) por el formulario:
            <AddSubtaskForm key={task.id} onAdd={onAddSubtask} />
            key={task.id}: al cambiar de tarea, React crea un formulario nuevo y el texto
            que estuvieras escribiendo no se "pasa" a la otra tarea. */}
        <button type="button" className="button button--dashed" disabled>
          + Añadir subtarea
        </button>
      </div>
    </section>
  );
}
