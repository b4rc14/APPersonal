// =====================================================================
// components/AddSubtaskForm.tsx — campo para añadir una subtarea
// =====================================================================
// Un formulario de una sola línea: escribes y pulsas Enter (o el botón).
//
// ESCRIBE DEBAJO EL CÓDIGO DE ESTOS COMENTARIOS, BLOQUE A BLOQUE.
// =====================================================================

// ---------------------------------------------------------------------
// 1) IMPORTS
// ---------------------------------------------------------------------
//    import { useState } from 'react';
//    import type { FormEvent } from 'react';

// ---------------------------------------------------------------------
// 2) PROPS
// ---------------------------------------------------------------------
// onAdd devuelve una Promise: así podemos esperar a que se guarde antes de vaciar el campo.
//
//    type AddSubtaskFormProps = {
//      onAdd: (title: string) => Promise<void>;
//    };

// ---------------------------------------------------------------------
// 3) EL COMPONENTE
// ---------------------------------------------------------------------
// trimmed: el texto sin espacios al principio y al final. Vacío → el botón se desactiva.
//
//    export function AddSubtaskForm({ onAdd }: AddSubtaskFormProps) {
//      const [title, setTitle] = useState('');
//      const trimmed = title.trim();
//
//      async function handleSubmit(event: FormEvent<HTMLFormElement>) {
//        event.preventDefault();
//        if (!trimmed) return;
//        await onAdd(trimmed);
//        setTitle('');
//      }
//
//      return (
//        <form className="add-subtask" onSubmit={handleSubmit}>
//          <input
//            aria-label="Nueva subtarea"
//            placeholder="Añadir una subtarea…"
//            value={title}
//            onChange={(event) => setTitle(event.target.value)}
//          />
//          <button type="submit" className="button button--dashed" disabled={!trimmed}>
//            + Añadir
//          </button>
//        </form>
//      );
//    }
