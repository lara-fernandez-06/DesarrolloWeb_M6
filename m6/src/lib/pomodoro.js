// Lógica pura del Pomodoro (sin React): se testea en tests/lib.

export const DURACIONES_MIN = { trabajo: 25, descansoCorto: 5, descansoLargo: 15 };

export const NOMBRES_FASE = { trabajo: 'Concentración', descansoCorto: 'Descanso corto', descansoLargo: 'Descanso largo' };

export const ESTADO_INICIAL = { fase: 'trabajo', completados: 0 };

/**
 * Fase que sigue a la actual. Tras cada trabajo se suma un pomodoro y toca
 * descanso: largo cada cuatro pomodoros, corto el resto.
 */
export function siguienteFase({ fase, completados }) {
  if (fase !== 'trabajo') return { fase: 'trabajo', completados };
  const total = completados + 1;
  return { fase: total % 4 === 0 ? 'descansoLargo' : 'descansoCorto', completados: total };
}

export function segundosDeFase(fase) {
  return DURACIONES_MIN[fase] * 60;
}

/** 1500 → "25:00" */
export function formatearReloj(segundos) {
  const s = Math.max(0, Math.ceil(segundos));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
