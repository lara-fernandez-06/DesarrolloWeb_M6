import { z } from 'zod';

export const DURACION_MAX_MIN = 180;

/**
 * Lo que el cliente puede enviar al crear una sesión. Es estricto: si llega
 * un `id` (u otro campo) se rechaza, porque el id lo pone el servidor.
 */
export const sesionNuevaSchema = z.strictObject({
  asignaturaSlug: z.string({ error: 'La asignatura es obligatoria' }).min(1, 'La asignatura es obligatoria'),
  inicio: z.iso
    .datetime({ offset: true, error: 'El inicio debe ser una fecha ISO 8601' })
    // Se escribe "no es mayor que ahora" para que una fecha mal escrita (NaN) no dé también este error.
    .refine((valor) => !(Date.parse(valor) > Date.now()), 'El inicio no puede estar en el futuro'),
  duracionMin: z
    .number({ error: 'La duración debe ser un número' })
    .int('La duración debe ser un número entero de minutos')
    .min(1, 'La duración mínima es 1 minuto')
    .max(DURACION_MAX_MIN, `La duración máxima es ${DURACION_MAX_MIN} minutos`),
});

/** Errores de Zod agrupados por campo, para la respuesta 400. */
export function detallesDeError(error) {
  return z.flattenError(error).fieldErrors;
}
