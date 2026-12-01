// =====================================================================
// components/TaskList.tsx — la columna con la lista de tareas
// =====================================================================
//
// ESCRIBE DEBAJO EL CÓDIGO DE ESTOS COMENTARIOS, BLOQUE A BLOQUE.
// =====================================================================

// ---------------------------------------------------------------------
// 1) IMPORTS
// ---------------------------------------------------------------------
//    import type { Project, TaskSummary } from '@appersonal/shared';
//    import { formatDueLabel, isUrgent } from '../utils/dates';
//    import { ProgressRing } from './ProgressRing';
import type { Project, TaskSummary } from '@appersonal/shared';
import { formatDueLabel, isUrgent } from '../utils/dates';
import { ProgressRing } from './ProgressRing';
// ---------------------------------------------------------------------
// 2) PROPS
// ---------------------------------------------------------------------
//    type TaskListProps = {
//      title: string;
//      tasks: TaskSummary[];
//      projects: Project[];
//      selectedTaskId: string | null;
//      onSelectTask: (taskId: string) => void;
//    };
type TaskListProps = {
  title: string;
  tasks: TaskSummary[];
  projects: Project[];
  selectedTaskId: string | null;
  onSelectTask: (taskId: string) => void;
};
// ---------------------------------------------------------------------
// 3) EL COMPONENTE
// ---------------------------------------------------------------------
// {tasks.length === 0 && <p>...</p>}: pinta el <p> solo si la condición es true
// (si es false, React no pinta nada).
//
// Dentro del map, la función tiene llaves { } y un return porque antes de
// devolver el <li> calculamos cosas (el proyecto de la tarea, si está seleccionada).
//
// project?.color ?? 'var(--muted)': si la tarea no tiene proyecto, project es
// undefined; ?. evita el error y ?? pone el gris por defecto.
//
// Todo el elemento es un <button> para que se pueda pulsar y usar con teclado.
//
//    export function TaskList({ title, tasks, projects, selectedTaskId, onSelectTask }: TaskListProps) {
//      return (
//        <section className="task-list" aria-label="Tareas">
//          <h2 className="task-list__title">{title}</h2>
//
//          {tasks.length === 0 && <p className="empty">No hay tareas todavía.</p>}
//
//          <ul>
//            {tasks.map((task) => {
//              const project = projects.find((p) => p.id === task.projectId);
//              const isSelected = task.id === selectedTaskId;
//
//              return (
//                <li key={task.id}>
//                  <button
//                    type="button"
//                    className={isSelected ? 'task-item is-selected' : 'task-item'}
//                    onClick={() => onSelectTask(task.id)}
//                  >
//                    <ProgressRing value={task.progress} />
//                    <span className="task-item__body">
//                      <span className="task-item__title">{task.title}</span>
//                      <span className="task-item__project">
//                        <span
//                          className="dot"
//                          style={{ background: project?.color ?? 'var(--muted)' }}
//                        />
//                        {project?.name ?? 'Sin proyecto'}
//                      </span>
//                    </span>
//                    <span
//                      className={isUrgent(task.dueDate) ? 'task-item__due is-urgent' : 'task-item__due'}
//                    >
//                      {formatDueLabel(task.dueDate)}
//                    </span>
//                  </button>
//                </li>
//              );
//            })}
//          </ul>
//        </section>
//      );
//    }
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
                className={isSelected ? 'task-item is-selected' : 'task-item'}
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
