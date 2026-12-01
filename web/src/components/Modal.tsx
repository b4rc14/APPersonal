// =====================================================================
// components/Modal.tsx — una ventana emergente reutilizable
// =====================================================================
// Usa <dialog>, una etiqueta de HTML hecha justo para esto (DAW): showModal() la
// abre por encima de todo, oscurece el fondo (::backdrop en el CSS), no deja
// tocar lo de detrás y se cierra con la tecla Escape sin programar nada.
//
// ESCRIBE DEBAJO EL CÓDIGO DE ESTOS COMENTARIOS, BLOQUE A BLOQUE.
// =====================================================================

// ---------------------------------------------------------------------
// 1) IMPORTS
// ---------------------------------------------------------------------
// ReactNode = "cualquier cosa que React sepa pintar" (es el tipo de children).
//
//    import { useEffect, useRef } from 'react';
//    import type { ReactNode } from 'react';

// ---------------------------------------------------------------------
// 2) PROPS
// ---------------------------------------------------------------------
// children: lo que pongas ENTRE <Modal> y </Modal> llega en esta prop especial.
//
//    type ModalProps = {
//      title: string;
//      onClose: () => void;
//      children: ReactNode;
//    };

// ---------------------------------------------------------------------
// 3) EL COMPONENTE
// ---------------------------------------------------------------------
// useRef: una "referencia" al elemento real del DOM, para poder llamar a sus métodos
// (dialog.showModal()). ref={dialogRef} conecta la referencia con el <dialog>.
//
// useEffect con [] al final: se ejecuta UNA vez, al aparecer el componente → abre
// la ventana. El if (!dialog.open) es porque en desarrollo React ejecuta los
// efectos dos veces a propósito (StrictMode) y abrirla dos veces da error.
//
// onClose: el navegador lo lanza al cerrar (p. ej. con Escape) → avisamos al padre.
//
//    export function Modal({ title, onClose, children }: ModalProps) {
//      const dialogRef = useRef<HTMLDialogElement>(null);
//
//      useEffect(() => {
//        const dialog = dialogRef.current;
//        if (dialog && !dialog.open) dialog.showModal();
//      }, []);
//
//      return (
//        <dialog ref={dialogRef} className="modal" onClose={onClose} aria-label={title}>
//          <h2 className="modal__title">{title}</h2>
//          {children}
//        </dialog>
//      );
//    }
