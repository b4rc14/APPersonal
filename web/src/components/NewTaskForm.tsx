// =====================================================================
// components/NewTaskForm.tsx — formulario de nueva tarea
// =====================================================================
// FORMULARIOS EN REACT ("componentes controlados"): cada campo tiene su useState.
// value={title} muestra el estado, y onChange lo actualiza con lo que escribes
// (event.target.value). Así, en todo momento, el estado ES lo que hay en el campo.
//
// ESCRIBE DEBAJO EL CÓDIGO DE ESTOS COMENTARIOS, BLOQUE A BLOQUE.
// =====================================================================

// ---------------------------------------------------------------------
// 1) IMPORTS
// ---------------------------------------------------------------------
// FormEvent: el tipo del evento de enviar un formulario.
//
//    import { useState } from 'react';
//    import type { FormEvent } from 'react';
//    import type { Project, TaskSummary } from '@appersonal/shared';
//    import { createTask } from '../api/client';
//    import { Modal } from './Modal';

// ---------------------------------------------------------------------
// 2) PROPS
// ---------------------------------------------------------------------
// defaultProjectId: si estás filtrando por un proyecto, la tarea nace en él.
//
//    type NewTaskFormProps = {
//      projects: Project[];
//      defaultProjectId: string | null;
//      onCreated: (task: TaskSummary) => void;
//      onCancel: () => void;
//    };

// ---------------------------------------------------------------------
// 3) EL COMPONENTE
// ---------------------------------------------------------------------
// handleSubmit:
//   - event.preventDefault(): por defecto, enviar un <form> RECARGA la página
//   (lo que se veía en HTML clásico). Esto lo impide: lo enviamos nosotros con fetch.
//   - saving desactiva el botón mientras se envía (evita crear la tarea dos veces).
//   - new Date(dueDate).toISOString(): el campo datetime-local da '2026-12-15T23:59'
//   en tu hora local; lo pasamos al formato ISO que espera la API.
//   - projectId || undefined: si está vacío (''), no lo mandamos.
//   - err instanceof Error ? ... : ...: en el catch, err puede ser cualquier cosa;
//   comprobamos que es un Error antes de leer su message.
//
// Validación del navegador (HTML puro, DAW): required = obligatorio;
// type="url" exige que sea un enlace; type="datetime-local" muestra un calendario.
// Si algo falla, el navegador no deja enviar y avisa él solo.
//
// <label> envolviendo a cada campo: al pulsar el texto se enfoca el campo, y los
// lectores de pantalla saben qué campo es.
// <select> con <option>: el desplegable de proyectos, generado con .map.
//
//    export function NewTaskForm({ projects, defaultProjectId, onCreated, onCancel }: NewTaskFormProps) {
//      const [title, setTitle] = useState('');
//      const [dueDate, setDueDate] = useState('');
//      const [projectId, setProjectId] = useState(defaultProjectId ?? '');
//      const [submissionLink, setSubmissionLink] = useState('');
//      const [description, setDescription] = useState('');
//      const [error, setError] = useState<string | null>(null);
//      const [saving, setSaving] = useState(false);
//
//      async function handleSubmit(event: FormEvent<HTMLFormElement>) {
//        event.preventDefault();
//        setSaving(true);
//        setError(null);
//        try {
//          const task = await createTask({
//            title,
//            dueDate: new Date(dueDate).toISOString(),
//            projectId: projectId || undefined,
//            submissionLink: submissionLink || undefined,
//            description: description || undefined,
//          });
//          onCreated(task);
//        } catch (err) {
//          setError(err instanceof Error ? err.message : 'No se ha podido crear la tarea.');
//          setSaving(false);
//        }
//      }
//
//      return (
//        <Modal title="Nueva tarea" onClose={onCancel}>
//          <form className="form" onSubmit={handleSubmit}>
//            <label className="field">
//              <span className="field__label">Título</span>
//              <input required value={title} onChange={(event) => setTitle(event.target.value)} />
//            </label>
//
//            <div className="form__row">
//              <label className="field">
//                <span className="field__label">Fecha de entrega</span>
//                <input
//                  type="datetime-local"
//                  required
//                  value={dueDate}
//                  onChange={(event) => setDueDate(event.target.value)}
//                />
//              </label>
//              <label className="field">
//                <span className="field__label">Proyecto</span>
//                <select value={projectId} onChange={(event) => setProjectId(event.target.value)}>
//                  <option value="">Sin proyecto</option>
//                  {projects.map((project) => (
//                    <option key={project.id} value={project.id}>
//                      {project.name}
//                    </option>
//                  ))}
//                </select>
//              </label>
//            </div>
//
//            <label className="field">
//              <span className="field__label">Enlace de entrega (opcional)</span>
//              <input
//                type="url"
//                placeholder="https://"
//                value={submissionLink}
//                onChange={(event) => setSubmissionLink(event.target.value)}
//              />
//            </label>
//
//            <label className="field">
//              <span className="field__label">Descripción (opcional)</span>
//              <textarea
//                rows={3}
//                value={description}
//                onChange={(event) => setDescription(event.target.value)}
//              />
//            </label>
//
//            {error && (
//              <p className="form__error" role="alert">
//                {error}
//              </p>
//            )}
//
//            <div className="form__actions">
//              <button type="button" className="button button--ghost" onClick={onCancel}>
//                Cancelar
//              </button>
//              <button type="submit" className="button button--primary" disabled={saving}>
//                {saving ? 'Creando…' : 'Crear tarea'}
//              </button>
//            </div>
//          </form>
//        </Modal>
//      );
//    }
