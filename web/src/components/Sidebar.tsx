import { APP_NAME } from '@appersonal/shared';
import type { Project, TaskSummary } from '@appersonal/shared';
import type { Theme } from '../hooks/useTheme';
import { ThemeToggle } from './ThemeToggle';

type SidebarProps = {
  projects: Project[];
  tasks: TaskSummary[];
  selectedProjectId: string | null;
  onSelectProject: (projectId: string | null) => void;
  theme: Theme;
  onToggleTheme: () => void;
  // TODO (6b): AÑADE estas dos props (avisan a App de que se ha pulsado cada botón):
  //    onNewTask: () => void;
  //    onNewProject: () => void;
};

export function Sidebar({
  projects,
  tasks,
  selectedProjectId,
  onSelectProject,
  theme,
  onToggleTheme,
  // TODO (6b): AÑADE aquí también los dos nombres:
  //    onNewTask,
  //    onNewProject,
}: SidebarProps) {
  return (
    <nav className="sidebar" aria-label="Proyectos">
      <div className="sidebar__brand">
        <span className="sidebar__logo" aria-hidden="true" />
        <span>{APP_NAME}</span>
      </div>

      {/* TODO (6b): en el botón de abajo, CAMBIA  disabled  POR  onClick={onNewTask} */}
      <button type="button" className="button button--primary" disabled>
        + Nueva tarea
      </button>

      <p className="section-label">Proyectos</p>
      <ul className="project-list">
        <li>
          <button
            type="button"
            className={selectedProjectId === null ? 'project-button is-active' : 'project-button'}
            onClick={() => onSelectProject(null)}
          >
            <span className="dot" style={{ background: 'var(--muted)' }} />
            <span className="project-button__name">Todas</span>
            <span className="project-button__count">{tasks.length}</span>
          </button>
        </li>
        {projects.map((project) => (
          <li key={project.id}>
            <button
              type="button"
              className={
                selectedProjectId === project.id ? 'project-button is-active' : 'project-button'
              }
              onClick={() => onSelectProject(project.id)}
            >
              <span className="dot" style={{ background: project.color }} />
              <span className="project-button__name">{project.name}</span>
              <span className="project-button__count">
                {tasks.filter((task) => task.projectId === project.id).length}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {/* TODO (6b): AÑADE aquí el botón de nuevo proyecto (debajo de la lista):
          <button type="button" className="project-button project-button--new" onClick={onNewProject}>
            + Nuevo proyecto
          </button>
      */}

      <div className="sidebar__spacer" />
      <ThemeToggle theme={theme} onToggle={onToggleTheme} />
    </nav>
  );
}
