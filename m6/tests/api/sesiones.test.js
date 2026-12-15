import { writeFile } from 'node:fs/promises';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GET, POST } from '@/app/api/sesiones/route';
import { peticion, peticionJson, prepararArchivo } from './preparacion';

vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));

const { escrituraBloqueada } = vi.hoisted(() => ({ escrituraBloqueada: { activa: false } }));

vi.mock('node:fs/promises', async (importOriginal) => {
  const original = await importOriginal();
  return {
    ...original,
    writeFile: async (...args) => {
      if (escrituraBloqueada.activa) {
        throw Object.assign(new Error('read-only file system'), { code: 'EROFS' });
      }
      return original.writeFile(...args);
    },
  };
});

let archivo;

beforeEach(async () => {
  archivo = await prepararArchivo();
});

afterEach(async () => {
  escrituraBloqueada.activa = false;
  await archivo.limpiar();
});

describe('GET /api/sesiones', () => {
  it('200 con todas las sesiones, la más reciente primero', async () => {
    const respuesta = await GET(peticion('/api/sesiones'));
    expect(respuesta.status).toBe(200);
    const { sesiones } = await respuesta.json();
    expect(sesiones.map((s) => s.id)).toEqual(['s-3', 's-2', 's-4', 's-1']);
  });

  it('filtra por asignatura', async () => {
    const respuesta = await GET(peticion('/api/sesiones?asignatura=historia'));
    const { sesiones } = await respuesta.json();
    expect(sesiones.map((s) => s.id)).toEqual(['s-3', 's-4']);
  });

  it('404 si la asignatura no existe', async () => {
    const respuesta = await GET(peticion('/api/sesiones?asignatura=quimica'));
    expect(respuesta.status).toBe(404);
    expect(await respuesta.json()).toEqual({ error: 'La asignatura «quimica» no existe' });
  });
});

describe('POST /api/sesiones', () => {
  const nueva = { asignaturaSlug: 'historia', inicio: '2026-12-10T09:00:00.000Z', duracionMin: 25 };

  it('201 con la sesión creada y un id puesto por el servidor', async () => {
    const respuesta = await POST(peticionJson('/api/sesiones', 'POST', nueva));
    expect(respuesta.status).toBe(201);
    const { sesion } = await respuesta.json();
    expect(sesion).toMatchObject(nueva);
    expect(sesion.id).toMatch(/^[0-9a-f-]{36}$/);

    const guardado = await archivo.leer();
    expect(guardado.sesiones).toHaveLength(5);
    expect(guardado.sesiones.at(-1)).toEqual(sesion);
  });

  it('400 con detalles si el body no cumple el esquema', async () => {
    const respuesta = await POST(peticionJson('/api/sesiones', 'POST', { ...nueva, duracionMin: 0 }));
    expect(respuesta.status).toBe(400);
    expect(await respuesta.json()).toEqual({
      error: 'La sesión no es válida',
      detalles: { duracionMin: ['La duración mínima es 1 minuto'] },
    });
    expect((await archivo.leer()).sesiones).toHaveLength(4);
  });

  it('400 si el body no es JSON', async () => {
    const respuesta = await POST(peticionJson('/api/sesiones', 'POST', '{roto'));
    expect(respuesta.status).toBe(400);
    expect(await respuesta.json()).toEqual({ error: 'El cuerpo debe ser JSON válido' });
  });

  it('400 si el cliente intenta poner el id', async () => {
    const respuesta = await POST(peticionJson('/api/sesiones', 'POST', { ...nueva, id: 'mio' }));
    expect(respuesta.status).toBe(400);
    expect((await archivo.leer()).sesiones).toHaveLength(4);
  });

  it('404 si la asignatura no existe', async () => {
    const respuesta = await POST(peticionJson('/api/sesiones', 'POST', { ...nueva, asignaturaSlug: 'quimica' }));
    expect(respuesta.status).toBe(404);
    expect(await respuesta.json()).toEqual({ error: 'La asignatura «quimica» no existe' });
  });

  it('503 con el aviso de modo demo si no se puede escribir', async () => {
    escrituraBloqueada.activa = true;
    const respuesta = await POST(peticionJson('/api/sesiones', 'POST', nueva));
    expect(respuesta.status).toBe(503);
    expect(await respuesta.json()).toEqual({
      error: 'Modo demo: las sesiones no se guardan en esta versión online.',
    });
  });
});

describe('errores inesperados', () => {
  it('500 con un mensaje claro si el archivo de datos está roto', async () => {
    const consola = vi.spyOn(console, 'error').mockImplementation(() => {});
    await writeFile(process.env.DATOS_ARCHIVO, '{ esto no es json', 'utf8');
    const respuesta = await GET(peticion('/api/sesiones'));
    expect(respuesta.status).toBe(500);
    expect(await respuesta.json()).toEqual({
      error: 'Error interno al leer las sesiones.',
    });
    expect(consola).toHaveBeenCalledTimes(1);
    consola.mockRestore();
  });
});
