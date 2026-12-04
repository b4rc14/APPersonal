import { useEffect, useState } from 'react';
import type { Project, TaskDetail, TaskSummary } from '@appersonal/shared';
import {
  createSubtask,
  getProjects,
  getTask,
  getTasks,
  setSubtaskCompleted,
  setTaskCompleted,
  deleteProject,
  deleteSubtask,
  deleteTask,
} from './api/client';
import { ConfirmDialog } from './components/ConfirmDialog';
import { NewProjectForm } from './components/NewProjectForm';
import { NewTaskForm } from './components/NewTaskForm';
import { Sidebar } from './components/Sidebar';
import { TaskDetailPanel } from './components/TaskDetailPanel';
import { TaskList } from './components/TaskList';
import { useTheme } from './hooks/useTheme';
const API_ERROR = 'No se puede conectar con la API.';

type PendingDelete = { kind: 'task'; task: TaskDetail } | { kind: 'project'; project: Project };

export function App() {
  const { theme, toggleTheme } = useTheme();

  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<TaskSummary[]>([]);
  const [taskDetail, setTaskDetail] = useState<TaskDetail | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dataVersion, setDataVersion] = useState(0);
  const [openForm, setOpenForm] = useState<'task' | 'project' | null>(null);
  const [pendingDelete, setPendingDelete] = useState<PendingDelete | null>(null);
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

  async function handleToggleTask(taskId: string, completed: boolean) {
    try {
      await setTaskCompleted(taskId, completed);
      reload();
    } catch {
      setError('No se ha podido guardar el cambio.');
    }
  }

  async function handleToggleSubtask(subtaskId: string, completed: boolean) {
    try {
      await setSubtaskCompleted(subtaskId, completed);
      reload();
    } catch {
      setError('No se ha podido guardar el cambio.');
    }
  }
  async function handleAddSubtask(title: string) {
    if (!activeTaskId) return;
    try {
      await createSubtask(activeTaskId, title);
      reload();
    } catch {
      setError('No se ha podido añadir la subtarea.');
    }
  }
  function handleTaskCreated(task: TaskSummary) {
    setOpenForm(null);
    setSelectedTaskId(task.id);
    reload();
  }
  function handleProjectCreated() {
    setOpenForm(null);
    reload();
  }

  async function handleDeleteSubtask(subtaskId: string) {
    try {
      await deleteSubtask(subtaskId);
      reload();
    } catch {
      setError('No se ha podido eliminar la subtarea.');
    }
  }

  async function handleConfirmDelete() {
    if (!pendingDelete) return;
    try {
      if (pendingDelete.kind === 'task') {
        await deleteTask(pendingDelete.task.id);
        setSelectedTaskId(null);
      } else {
        await deleteProject(pendingDelete.project.id);
        if (selectedProjectId === pendingDelete.project.id) setSelectedProjectId(null);
      }
      reload();
    } catch {
      setError('No se ha podido eliminar.');
    }
    setPendingDelete(null);
  }
  return (
    <div className="app">
      <Sidebar
        projects={projects}
        tasks={tasks}
        selectedProjectId={selectedProjectId}
        onSelectProject={handleSelectProject}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNewTask={() => setOpenForm('task')}
        onNewProject={() => setOpenForm('project')}
        onDeleteProject={(project) => setPendingDelete({ kind: 'project', project })}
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
        onAddSubtask={handleAddSubtask}
        onToggleTask={handleToggleTask}
        onDeleteTask={(task) => setPendingDelete({ kind: 'task', task })}
        onDeleteSubtask={handleDeleteSubtask}
      />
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
      {pendingDelete?.kind === 'task' && (
        <ConfirmDialog
          title="Eliminar tarea"
          message={`¿Seguro que quieres eliminar «${pendingDelete.task.title}»? Se borrarán también sus subtareas. No se puede deshacer.`}
          confirmLabel="Eliminar tarea"
          onConfirm={handleConfirmDelete}
          onCancel={() => setPendingDelete(null)}
        />
      )}
      {pendingDelete?.kind === 'project' && (
        <ConfirmDialog
          title="Eliminar proyecto"
          message={`¿Seguro que quieres eliminar «${pendingDelete.project.name}»? Sus tareas no se borran: se quedan sin proyecto.`}
          confirmLabel="Eliminar proyecto"
          onConfirm={handleConfirmDelete}
          onCancel={() => setPendingDelete(null)}
        />
      )}
      {error && (
        <div className="toast" role="alert">
          {error}
        </div>
      )}
    </div>
  );
}
