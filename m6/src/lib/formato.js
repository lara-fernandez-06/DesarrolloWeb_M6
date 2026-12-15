const fechaFmt = new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/Madrid' });
const horaFmt = new Intl.DateTimeFormat('es-ES', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Madrid' });

/** 85 → "1 h 25 min" */
export function formatearMinutos(minutos) {
  const horas = Math.floor(minutos / 60);
  const resto = minutos % 60;
  if (horas === 0) return `${resto} min`;
  return resto === 0 ? `${horas} h` : `${horas} h ${resto} min`;
}

/** plural(1, 'día') → "1 día"; plural(3, 'día') → "3 días" */
export function plural(n, singular, pluralTexto = `${singular}s`) {
  return `${n} ${n === 1 ? singular : pluralTexto}`;
}

/** Instante ISO → "lunes, 14 de diciembre, 18:30" (hora de Madrid) */
export function fechaYHora(iso) {
  const fecha = new Date(iso);
  return `${fechaFmt.format(fecha)}, ${horaFmt.format(fecha)}`;
}
