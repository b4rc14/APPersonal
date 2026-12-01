import { useEffect, useState } from 'react';
import type { Project, TaskDetail, TaskSummary } from '@appersonal/shared';
// TODO (6b): SUSTITUYE la línea de abajo (import de './api/client') por esta, que añade createSubtask:
//    import {
//      createSubtask,
//      getProjects,
//      getTask,
//      getTasks,
//      setSubtaskCompleted,
//    } from './api/client';
import { getProjects, getTask, getTasks, setSubtaskCompleted } from './api/client';
// TODO (6b): AÑADE estos dos imports:
//    import { NewProjectForm } from './components/NewProjectForm';
//    import { NewTaskForm } from './components/NewTaskForm';
import { Sidebar } from './components/Sidebar';
import { TaskDetailPanel } from './components/TaskDetailPanel';
import { TaskList } from './components/TaskList';
import { useTheme } from './hooks/useTheme';
const API_ERROR = 'No se puede conectar con la API.';
export function App() {
  const { theme, toggleTheme } = useTheme();

  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<TaskSummary[]>([]);
  const [taskDetail, setTaskDetail] = useState<TaskDetail | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dataVersion, setDataVersion] = useState(0);
  // TODO (6b): AÑADE este estado: qué formulario está abierto ('task', 'project' o ninguno).
  //    const [openForm, setOpenForm] = useState<'task' | 'project' | null>(null);

  const reload = () => setDataVersion((version) => version + 1);

  const visibleTasks = selectedProjectId
    ? tasks.filter((task) => task.projectId === selectedProjectId)
    : tasks;
  const activeTaskId = selectedTaskId ?? visibleTasks[0]?.id ?? null;
  const selectedProject = projects.find((project) => project.id === selectedProjectId);

  useEffect(() => {
    let cancelled = false;
    Promise.all([getProjects(), getTasks()])
      .then(([projectList, taskList]) => {
        if (cancelled) return;
        setProjects(projectList);
        setTasks(taskList);
        setError(null);
      })
      .catch(() => {
        if (!cancelled) setError(API_ERROR);
      });
    return () => {
      cancelled = true;
    };
  }, [dataVersion]);

  useEffect(() => {
    if (!activeTaskId) return;
    let cancelled = false;
    getTask(activeTaskId)
      .then((detail) => {
        if (!cancelled) setTaskDetail(detail);
      })
      .catch(() => {
        if (!cancelled) setError(API_ERROR);
      });
    return () => {
      cancelled = true;
    };
  }, [activeTaskId, dataVersion]);

  const visibleDetail = taskDetail?.id === activeTaskId ? taskDetail : null;

  function handleSelectProject(projectId: string | null) {
    setSelectedProjectId(projectId);
    setSelectedTaskId(null);
  }

  async function handleToggleSubtask(subtaskId: string, completed: boolean) {
    try {
      await setSubtaskCompleted(subtaskId, completed);
      reload();
    } catch {
      setError('No se ha podido guardar el cambio.');
    }
  }

  // TODO (6b): AÑADE estas tres funciones:
  //
  // Añadir una subtarea a la tarea abierta. Igual que handleToggleSubtask.
  //    async function handleAddSubtask(title: string) {
  //      if (!activeTaskId) return;
  //      try {
  //        await createSubtask(activeTaskId, title);
  //        reload();
  //      } catch {
  //        setError('No se ha podido añadir la subtarea.');
  //      }
  //    }
  //
  // Cuando se crea una tarea: cerrar el formulario, abrir la tarea nueva y recargar.
  //    function handleTaskCreated(task: TaskSummary) {
  //      setOpenForm(null);
  //      setSelectedTaskId(task.id);
  //      reload();
  //    }
  //
  //    function handleProjectCreated() {
  //      setOpenForm(null);
  //      reload();
  //    }

  return (
    <div className="app">
      <Sidebar
        projects={projects}
        tasks={tasks}
        selectedProjectId={selectedProjectId}
        onSelectProject={handleSelectProject}
        theme={theme}
        onToggleTheme={toggleTheme}
        // TODO (6b): AÑADE estas dos props. Al pulsar cada botón, se abre su formulario:
        //    onNewTask={() => setOpenForm('task')}
        //    onNewProject={() => setOpenForm('project')}
      />
      <TaskList
        title={selectedProject?.name ?? 'Todas las tareas'}
        tasks={visibleTasks}
        projects={projects}
        selectedTaskId={activeTaskId}
        onSelectTask={setSelectedTaskId}
      />
      <TaskDetailPanel
        task={visibleDetail}
        project={projects.find((project) => project.id === visibleDetail?.projectId)}
        onToggleSubtask={handleToggleSubtask}
        // TODO (6b): AÑADE esta prop:
        //    onAddSubtask={handleAddSubtask}
      />
      {/* TODO (6b): AÑADE aquí los dos formularios. Solo se pintan si están abiertos
          (y al cerrarse desaparecen, así la próxima vez empiezan vacíos):

          {openForm === 'task' && (
            <NewTaskForm
              projects={projects}
              defaultProjectId={selectedProjectId}
              onCreated={handleTaskCreated}
              onCancel={() => setOpenForm(null)}
            />
          )}
          {openForm === 'project' && (
            <NewProjectForm onCreated={handleProjectCreated} onCancel={() => setOpenForm(null)} />
          )}
      */}
      {error && (
        <div className="toast" role="alert">
          {error}
        </div>
      )}
    </div>
  );
}
