// =====================================================================
// components/NewProjectForm.tsx — formulario de nuevo proyecto
// =====================================================================
// Igual que el de tareas, más un selector de color hecho con botones de radio.
//
// ESCRIBE DEBAJO EL CÓDIGO DE ESTOS COMENTARIOS, BLOQUE A BLOQUE.
// =====================================================================

// ---------------------------------------------------------------------
// 1) IMPORTS
// ---------------------------------------------------------------------
//    import { useState } from 'react';
//    import type { FormEvent } from 'react';
//    import type { Project } from '@appersonal/shared';
//    import { createProject } from '../api/client';
//    import { Modal } from './Modal';

// ---------------------------------------------------------------------
// 2) COLORES DISPONIBLES
// ---------------------------------------------------------------------
//    const COLORS = ['#2563eb', '#16a34a', '#9333ea', '#ea580c', '#db2777', '#0891b2'];

// ---------------------------------------------------------------------
// 3) PROPS
// ---------------------------------------------------------------------
//    type NewProjectFormProps = {
//      onCreated: (project: Project) => void;
//      onCancel: () => void;
//    };

// ---------------------------------------------------------------------
// 4) EL COMPONENTE
// ---------------------------------------------------------------------
// COLORS[0] ?? '#2563eb': por noUncheckedIndexedAccess, COLORS[0] podría ser
// undefined para TypeScript, así que damos un valor por si acaso.
//
// <fieldset> + <legend>: agrupan campos relacionados (HTML de formularios, DAW).
// Cada color es un <input type="radio"> (solo uno elegido a la vez, porque todos
// comparten name="color") con un círculo de color al lado. En el CSS, el radio
// se oculta y se marca el círculo del elegido con el selector :checked + .
//
//    export function NewProjectForm({ onCreated, onCancel }: NewProjectFormProps) {
//      const [name, setName] = useState('');
//      const [color, setColor] = useState(COLORS[0] ?? '#2563eb');
//      const [error, setError] = useState<string | null>(null);
//
//      async function handleSubmit(event: FormEvent<HTMLFormElement>) {
//        event.preventDefault();
//        try {
//          onCreated(await createProject({ name, color }));
//        } catch (err) {
//          setError(err instanceof Error ? err.message : 'No se ha podido crear el proyecto.');
//        }
//      }
//
//      return (
//        <Modal title="Nuevo proyecto" onClose={onCancel}>
//          <form className="form" onSubmit={handleSubmit}>
//            <label className="field">
//              <span className="field__label">Nombre</span>
//              <input required value={name} onChange={(event) => setName(event.target.value)} />
//            </label>
//
//            <fieldset className="field color-picker">
//              <legend className="field__label">Color</legend>
//              {COLORS.map((option) => (
//                <label key={option} className="color-picker__option">
//                  <input
//                    type="radio"
//                    name="color"
//                    value={option}
//                    checked={color === option}
//                    onChange={() => setColor(option)}
//                  />
//                  <span className="color-picker__swatch" style={{ background: option }} />
//                </label>
//              ))}
//            </fieldset>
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
//              <button type="submit" className="button button--primary">
//                Crear proyecto
//              </button>
//            </div>
//          </form>
//        </Modal>
//      );
//    }
