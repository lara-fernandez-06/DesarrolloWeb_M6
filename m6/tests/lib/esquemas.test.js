import { describe, expect, it } from 'vitest';
import { detallesDeError, sesionNuevaSchema } from '@/lib/esquemas';

const valida = { asignaturaSlug: 'matematicas', inicio: '2026-12-01T10:00:00.000Z', duracionMin: 25 };

describe('sesionNuevaSchema', () => {
  it('acepta una sesión correcta', () => {
    expect(sesionNuevaSchema.parse(valida)).toEqual(valida);
  });

  it('rechaza un id enviado por el cliente', () => {
    const resultado = sesionNuevaSchema.safeParse({ ...valida, id: 'mio' });
    expect(resultado.success).toBe(false);
    expect(resultado.error.issues[0]).toMatchObject({ code: 'unrecognized_keys', keys: ['id'] });
  });

  it.each([
    [0, 'La duración mínima es 1 minuto'],
    [181, 'La duración máxima es 180 minutos'],
    [12.5, 'La duración debe ser un número entero de minutos'],
    ['25', 'La duración debe ser un número'],
  ])('rechaza duracionMin = %s', (duracionMin, mensaje) => {
    const resultado = sesionNuevaSchema.safeParse({ ...valida, duracionMin });
    expect(detallesDeError(resultado.error).duracionMin).toEqual([mensaje]);
  });

  it('acepta los límites 1 y 180', () => {
    expect(sesionNuevaSchema.safeParse({ ...valida, duracionMin: 1 }).success).toBe(true);
    expect(sesionNuevaSchema.safeParse({ ...valida, duracionMin: 180 }).success).toBe(true);
  });

  it('rechaza un inicio futuro', () => {
    const manana = new Date(Date.now() + 86_400_000).toISOString();
    const resultado = sesionNuevaSchema.safeParse({ ...valida, inicio: manana });
    expect(detallesDeError(resultado.error).inicio).toEqual(['El inicio no puede estar en el futuro']);
  });

  it('rechaza un inicio que no es ISO', () => {
    const resultado = sesionNuevaSchema.safeParse({ ...valida, inicio: '14/12/2026' });
    expect(detallesDeError(resultado.error).inicio).toEqual(['El inicio debe ser una fecha ISO 8601']);
  });

  it('rechaza que falte la asignatura', () => {
    const { asignaturaSlug, ...sinAsignatura } = valida;
    const resultado = sesionNuevaSchema.safeParse(sinAsignatura);
    expect(asignaturaSlug).toBe('matematicas');
    expect(detallesDeError(resultado.error).asignaturaSlug).toEqual(['La asignatura es obligatoria']);
  });
});
