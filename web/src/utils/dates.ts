const DAY_MS = 24 * 60 * 60 * 1000;

export function daysUntil(isoDate: string, now: Date = new Date()): number {
  return Math.ceil((Date.parse(isoDate) - now.getTime()) / DAY_MS);
}

export function isUrgent(isoDate: string, now: Date = new Date()): boolean {
  return daysUntil(isoDate, now) <= 3;
}

export function formatDueLabel(isoDate: string, now: Date = new Date()): string {
  const days = daysUntil(isoDate, now);
  if (days < 0) return 'Vencida';
  if (days === 0) return 'Hoy';
  if (days === 1) return 'Mañana';
  if (days <= 7) return `En ${days} días`;
  return new Date(isoDate).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
}

export function formatFullDate(isoDate: string): string {
  return new Date(isoDate).toLocaleString('es-ES', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}
export function formatRemaining(isoDate: string, now: Date = new Date()): string {
  const days = daysUntil(isoDate, now);
  if (days < 0) return `venció hace ${-days} días`;
  if (days === 0) return 'vence hoy';
  if (days === 1) return 'queda 1 día';
  return `quedan ${days} días`;
}
