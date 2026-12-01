// =====================================================================
// components/ThemeToggle.tsx — botón de modo claro / oscuro
// =====================================================================
//
// ESCRIBE DEBAJO EL CÓDIGO DE ESTOS COMENTARIOS, BLOQUE A BLOQUE.
// =====================================================================

// ---------------------------------------------------------------------
// 1) IMPORT DEL TIPO
// ---------------------------------------------------------------------
//    import type { Theme } from '../hooks/useTheme';
import type { Theme } from '../hooks/useTheme';
// ---------------------------------------------------------------------
// 2) PROPS
// ---------------------------------------------------------------------
// onToggle: () => void → una función sin parámetros que no devuelve nada.
// El botón no sabe cambiar el tema: avisa a quien lo usa (App) llamando a onToggle.
//
//    type ThemeToggleProps = {
//      theme: Theme;
//      onToggle: () => void;
//    };
type ThemeToggleProps = {
  theme: Theme;
  onToggle: () => void;
};
// ---------------------------------------------------------------------
// 3) EL COMPONENTE
// ---------------------------------------------------------------------
// onClick={onToggle}: al pulsar, llama a la función (sin paréntesis: se PASA la
// función, no se ejecuta aquí).
//
// condición ? (A) : (B) dentro del JSX: pinta A o B. En modo oscuro se ve el sol
// (para pasar a claro) y en claro, la luna.
// En SVG dentro de JSX los atributos con guion van en camelCase: stroke-width → strokeWidth.
//
//    export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
//      const isDark = theme === 'dark';
//
//      return (
//        <button type="button" className="theme-toggle" onClick={onToggle}>
//          {isDark ? (
//            <svg
//              width="18"
//              height="18"
//              viewBox="0 0 24 24"
//              fill="none"
//              stroke="currentColor"
//              strokeWidth="2"
//              strokeLinecap="round"
//              aria-hidden="true"
//            >
//              <circle cx="12" cy="12" r="4" />
//              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
//            </svg>
//          ) : (
//            <svg
//              width="18"
//              height="18"
//              viewBox="0 0 24 24"
//              fill="none"
//              stroke="currentColor"
//              strokeWidth="2"
//              strokeLinecap="round"
//              strokeLinejoin="round"
//              aria-hidden="true"
//            >
//              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
//            </svg>
//          )}
//          <span>{isDark ? 'Modo claro' : 'Modo oscuro'}</span>
//        </button>
//      );
//    }
export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <button type="button" className="theme-toggle" onClick={onToggle}>
      {isDark ? (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      )}
      <span>{isDark ? 'Modo claro' : 'Modo oscuro'}</span>
    </button>
  );
}
