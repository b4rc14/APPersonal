import type { Project, TaskSummary } from '@appersonal/shared';
import { formatDueLabel, isUrgent } from '../utils/dates';
import { ProgressRing } from './ProgressRing';
type TaskListProps = {
  title: string;
  tasks: TaskSummary[];
  projects: Project[];
  selectedTaskId: string | null;
  onSelectTask: (taskId: string) => void;
};

export function TaskList({ title, tasks, projects, selectedTaskId, onSelectTask }: TaskListProps) {
  return (
    <section className="task-list" aria-label="Tareas">
      <h2 className="task-list__title">{title}</h2>

      {tasks.length === 0 && <p className="empty">No hay tareas todavía.</p>}

      <ul>
        {tasks.map((task) => {
          const project = projects.find((p) => p.id === task.projectId);
          const isSelected = task.id === selectedTaskId;

          return (
            <li key={task.id}>
              <button
                type="button"
                className={`task-item${isSelected ? ' is-selected' : ''}${task.progress === 100 ? ' is-done' : ''}`}
                onClick={() => onSelectTask(task.id)}
              >
                <ProgressRing value={task.progress} />
                <span className="task-item__body">
                  <span className="task-item__title">{task.title}</span>
                  <span className="task-item__project">
                    <span
                      className="dot"
                      style={{ background: project?.color ?? 'var(--muted)' }}
                    />
                    {project?.name ?? 'Sin proyecto'}
                  </span>
                </span>
                <span
                  className={isUrgent(task.dueDate) ? 'task-item__due is-urgent' : 'task-item__due'}
                >
                  {formatDueLabel(task.dueDate)}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
