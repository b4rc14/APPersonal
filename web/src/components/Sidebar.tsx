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
  onNewTask: () => void;
  onNewProject: () => void;
  onDeleteProject: (project: Project) => void;
};

export function Sidebar({
  projects,
  tasks,
  selectedProjectId,
  onSelectProject,
  theme,
  onToggleTheme,
  onNewTask,
  onNewProject,
  onDeleteProject,
}: SidebarProps) {
  return (
    <nav className="sidebar" aria-label="Proyectos">
      <div className="sidebar__brand">
        <span className="sidebar__logo" aria-hidden="true" />
        <span>{APP_NAME}</span>
      </div>

      <button type="button" className="button button--primary" onClick={onNewTask}>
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
          <li key={project.id} className="project-row">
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
            <button
              type="button"
              className="icon-button project-row__delete"
              aria-label={`Eliminar el proyecto ${project.name}`}
              onClick={() => onDeleteProject(project)}
            >
              <TrashIcon />
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="project-button project-button--new" onClick={onNewProject}>
        + Nuevo proyecto
      </button>

      <div className="sidebar__spacer" />
      <ThemeToggle theme={theme} onToggle={onToggleTheme} />
    </nav>
  );
}

function TrashIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" />
    </svg>
  );
}
