import { describe, expect, it } from 'vitest';
import { calcularRacha, diaLocal, lunesDe, minutosSemana, resumenAsignatura, sumarDias } from '@/lib/estadisticas';

/** Sesión de prueba con el inicio en UTC. */
const sesion = (inicio, duracionMin = 25, asignaturaSlug = 'mates') => ({
  id: inicio,
  asignaturaSlug,
  inicio,
  duracionMin,
});

describe('diaLocal', () => {
  it('devuelve el día en formato YYYY-MM-DD', () => {
    expect(diaLocal('2026-12-14T10:00:00.000Z')).toBe('2026-12-14');
  });

  it('una sesión a las 00:30 de Madrid cuenta para ese día aunque en UTC sea el anterior', () => {
    expect(diaLocal('2026-12-13T23:30:00.000Z')).toBe('2026-12-14');
  });

  it('en verano (UTC+2) las 23:00 UTC ya son el día siguiente en Madrid', () => {
    expect(diaLocal('2026-07-10T22:30:00.000Z')).toBe('2026-07-11');
    expect(diaLocal('2026-07-10T21:30:00.000Z')).toBe('2026-07-10');
  });
});

describe('sumarDias y lunesDe', () => {
  it('suma y resta días cruzando meses y años', () => {
    expect(sumarDias('2026-12-31', 1)).toBe('2027-01-01');
    expect(sumarDias('2026-03-01', -1)).toBe('2026-02-28');
    expect(sumarDias('2028-03-01', -1)).toBe('2028-02-29'); // 2028 es bisiesto
  });

  it('el día del cambio de hora (29 de marzo de 2026) no se salta ni se repite', () => {
    expect(sumarDias('2026-03-28', 1)).toBe('2026-03-29');
    expect(sumarDias('2026-03-29', 1)).toBe('2026-03-30');
  });

  it('lunesDe devuelve el lunes de la semana (el domingo pertenece a la semana anterior)', () => {
    expect(lunesDe('2026-12-14')).toBe('2026-12-14'); // lunes
    expect(lunesDe('2026-12-20')).toBe('2026-12-14'); // domingo
    expect(lunesDe('2027-01-01')).toBe('2026-12-28'); // semana que cruza el año
  });
});

describe('calcularRacha', () => {
  const hoy = '2026-12-15';

  it('cuenta días consecutivos que terminan hoy', () => {
    const sesiones = [
      sesion('2026-12-13T10:00:00.000Z'),
      sesion('2026-12-14T10:00:00.000Z'),
      sesion('2026-12-15T10:00:00.000Z'),
    ];
    expect(calcularRacha(sesiones, hoy)).toBe(3);
  });

  it('varias sesiones el mismo día cuentan como un solo día', () => {
    const sesiones = [
      sesion('2026-12-15T08:00:00.000Z'),
      sesion('2026-12-15T12:00:00.000Z'),
      sesion('2026-12-15T19:00:00.000Z'),
    ];
    expect(calcularRacha(sesiones, hoy)).toBe(1);
  });

  it('un hueco rompe la racha', () => {
    const sesiones = [
      sesion('2026-12-11T10:00:00.000Z'),
      sesion('2026-12-12T10:00:00.000Z'),
      sesion('2026-12-14T10:00:00.000Z'),
      sesion('2026-12-15T10:00:00.000Z'),
    ];
    expect(calcularRacha(sesiones, hoy)).toBe(2);
  });

  it('da igual el orden del array', () => {
    const sesiones = [
      sesion('2026-12-15T10:00:00.000Z'),
      sesion('2026-12-13T10:00:00.000Z'),
      sesion('2026-12-14T10:00:00.000Z'),
    ];
    expect(calcularRacha(sesiones, hoy)).toBe(3);
  });

  it('sigue viva si el último día con estudio fue ayer', () => {
    const sesiones = [sesion('2026-12-13T10:00:00.000Z'), sesion('2026-12-14T10:00:00.000Z')];
    expect(calcularRacha(sesiones, hoy)).toBe(2);
  });

  it('se pierde si el último día con estudio fue anteayer', () => {
    const sesiones = [sesion('2026-12-12T10:00:00.000Z'), sesion('2026-12-13T10:00:00.000Z')];
    expect(calcularRacha(sesiones, hoy)).toBe(0);
  });

  it('usa el día de Madrid: las 00:30 de hoy cuentan para hoy', () => {
    const sesiones = [sesion('2026-12-14T10:00:00.000Z'), sesion('2026-12-14T23:30:00.000Z')];
    expect(calcularRacha(sesiones, hoy)).toBe(2);
  });

  it('cruza el fin de año', () => {
    const sesiones = [
      sesion('2026-12-30T10:00:00.000Z'),
      sesion('2026-12-31T10:00:00.000Z'),
      sesion('2027-01-01T10:00:00.000Z'),
      sesion('2027-01-02T10:00:00.000Z'),
    ];
    expect(calcularRacha(sesiones, '2027-01-02')).toBe(4);
  });

  it('sin sesiones la racha es 0', () => {
    expect(calcularRacha([], hoy)).toBe(0);
  });
});

describe('minutosSemana', () => {
  it('suma solo de lunes a domingo de la semana de hoy, en hora de Madrid', () => {
    const sesiones = [
      sesion('2026-12-13T10:00:00.000Z', 100), // domingo anterior: fuera
      sesion('2026-12-14T10:00:00.000Z', 50), // lunes
      sesion('2026-12-16T10:00:00.000Z', 25), // miércoles
      sesion('2026-12-20T20:00:00.000Z', 25), // domingo: dentro
      sesion('2026-12-20T23:30:00.000Z', 25), // ya es lunes 21 en Madrid: fuera
    ];
    expect(minutosSemana(sesiones, '2026-12-16')).toBe(100);
  });

  it('sin sesiones esta semana da 0', () => {
    expect(minutosSemana([sesion('2026-12-01T10:00:00.000Z', 50)], '2026-12-16')).toBe(0);
  });
});

describe('resumenAsignatura', () => {
  const mates = { slug: 'mates', nombre: 'Mates', color: 'marea', objetivoSemanalMin: 100 };
  const sesiones = [
    sesion('2026-12-14T10:00:00.000Z', 25),
    sesion('2026-12-15T10:00:00.000Z', 25),
    sesion('2026-12-01T12:00:00.000Z', 90),
  ];

  it('calcula total, número de sesiones, racha y porcentaje de la semana', () => {
    expect(resumenAsignatura(mates, sesiones, '2026-12-15')).toEqual({
      total: 140,
      numSesiones: 3,
      racha: 2,
      semana: 50,
      porcentaje: 50,
    });
  });

  it('el porcentaje no pasa de 100 aunque se supere el objetivo', () => {
    const muchas = [sesion('2026-12-15T10:00:00.000Z', 180)];
    expect(resumenAsignatura(mates, muchas, '2026-12-15').porcentaje).toBe(100);
  });

  it('con objetivo 0 el porcentaje es 0 (no divide entre cero)', () => {
    const sinObjetivo = { ...mates, objetivoSemanalMin: 0 };
    expect(resumenAsignatura(sinObjetivo, sesiones, '2026-12-15').porcentaje).toBe(0);
  });

  it('sin sesiones todo es 0', () => {
    expect(resumenAsignatura(mates, [], '2026-12-15')).toEqual({ total: 0, numSesiones: 0, racha: 0, semana: 0, porcentaje: 0 });
  });
});
