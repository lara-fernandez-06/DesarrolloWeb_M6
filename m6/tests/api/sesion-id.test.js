import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DELETE } from '@/app/api/sesiones/[id]/route';
import { contexto, peticion, prepararArchivo } from './preparacion';

vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));

let archivo;

beforeEach(async () => {
  archivo = await prepararArchivo();
});

afterEach(async () => {
  await archivo.limpiar();
});

describe('DELETE /api/sesiones/[id]', () => {
  it('204 sin cuerpo y la sesión desaparece del archivo', async () => {
    const respuesta = await DELETE(peticion('/api/sesiones/s-2', { method: 'DELETE' }), contexto('s-2'));
    expect(respuesta.status).toBe(204);
    expect(await respuesta.text()).toBe('');
    const { sesiones } = await archivo.leer();
    expect(sesiones.map((s) => s.id)).toEqual(['s-1', 's-3', 's-4']);
  });

  it('404 si la sesión no existe, y no se borra nada', async () => {
    const respuesta = await DELETE(peticion('/api/sesiones/nada', { method: 'DELETE' }), contexto('nada'));
    expect(respuesta.status).toBe(404);
    expect(await respuesta.json()).toEqual({ error: 'La sesión no existe' });
    expect((await archivo.leer()).sesiones).toHaveLength(4);
  });

  it('borrar dos veces la misma: la segunda da 404', async () => {
    await DELETE(peticion('/api/sesiones/s-1', { method: 'DELETE' }), contexto('s-1'));
    const segunda = await DELETE(peticion('/api/sesiones/s-1', { method: 'DELETE' }), contexto('s-1'));
    expect(segunda.status).toBe(404);
  });
});
