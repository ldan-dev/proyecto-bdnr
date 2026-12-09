export const creditos = (n) => `${Number(n ?? 0)} créditos`;

export const fecha = (f) =>
  f ? new Date(f).toLocaleDateString('es-MX', { timeZone: 'UTC' }) : '';

export const dia = (f) => (f ? String(f).slice(0, 10) : '');