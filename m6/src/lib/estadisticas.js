// Funciones puras (sin Next ni React): se testean en tests/lib.
// Los días se manejan como texto "YYYY-MM-DD" y siempre en hora de Madrid.

const formatoDia = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Madrid',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

/** Día ("YYYY-MM-DD") en que cae un instante en hora de Madrid. */
export function diaLocal(iso) {
  return formatoDia.format(new Date(iso));
}

/** Día de hoy en Madrid. */
export function hoyLocal(ahora = new Date()) {
  return diaLocal(ahora);
}

/** Suma n días (pueden ser negativos) a un "YYYY-MM-DD". En UTC para que los cambios de hora no afecten. */
export function sumarDias(dia, n) {
  const fecha = new Date(`${dia}T00:00:00Z`);
  fecha.setUTCDate(fecha.getUTCDate() + n);
  return fecha.toISOString().slice(0, 10);
}

/** Lunes de la semana a la que pertenece el día. */
export function lunesDe(dia) {
  const diaSemana = (new Date(`${dia}T00:00:00Z`).getUTCDay() + 6) % 7; // lunes = 0
  return sumarDias(dia, -diaSemana);
}

/**
 * Días seguidos con al menos una sesión. La racha sigue viva si termina hoy
 * o ayer (hoy todavía puedes estudiar); si el último día fue anteayer, es 0.
 */
export function calcularRacha(sesiones, hoy) {
  const dias = new Set(sesiones.map((s) => diaLocal(s.inicio)));
  let dia = dias.has(hoy) ? hoy : sumarDias(hoy, -1);
  let racha = 0;
  while (dias.has(dia)) {
    racha += 1;
    dia = sumarDias(dia, -1);
  }
  return racha;
}

/** Minutos de la semana (lunes a domingo) que contiene `hoy`. */
export function minutosSemana(sesiones, hoy) {
  const lunes = lunesDe(hoy);
  const domingo = sumarDias(lunes, 6);
  return sesiones
    .filter((s) => diaLocal(s.inicio) >= lunes && diaLocal(s.inicio) <= domingo)
    .reduce((total, s) => total + s.duracionMin, 0);
}

/** Cifras de una asignatura a partir de SUS sesiones. */
export function resumenAsignatura(asignatura, sesiones, hoy) {
  const semana = minutosSemana(sesiones, hoy);
  const objetivo = asignatura.objetivoSemanalMin;
  return {
    total: sesiones.reduce((t, s) => t + s.duracionMin, 0),
    numSesiones: sesiones.length,
    racha: calcularRacha(sesiones, hoy),
    semana,
    porcentaje: objetivo > 0 ? Math.min(100, Math.round((semana / objetivo) * 100)) : 0,
  };
}
