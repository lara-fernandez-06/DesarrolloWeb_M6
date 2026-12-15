import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

export const DATOS_PRUEBA = {
  asignaturas: [
    { slug: 'matematicas', nombre: 'Matemáticas', color: 'marea', objetivoSemanalMin: 300 },
    { slug: 'historia', nombre: 'Historia', color: 'mostaza', objetivoSemanalMin: 180 },
  ],
  sesiones: [
    { id: 's-1', asignaturaSlug: 'matematicas', inicio: '2026-11-30T10:00:00.000Z', duracionMin: 50 },
    { id: 's-2', asignaturaSlug: 'matematicas', inicio: '2026-12-14T10:00:00.000Z', duracionMin: 25 },
    { id: 's-3', asignaturaSlug: 'historia', inicio: '2026-12-15T16:00:00.000Z', duracionMin: 25 },
    // 00:30 del 1 de diciembre en Madrid (30 de noviembre en UTC)
    { id: 's-4', asignaturaSlug: 'historia', inicio: '2026-11-30T23:30:00.000Z', duracionMin: 25 },
  ],
};

/** Copia los datos de prueba a una carpeta temporal y apunta lib/datos.js a ella. */
export async function prepararArchivo() {
  const carpeta = await mkdtemp(path.join(tmpdir(), 'pomodoro-'));
  const ruta = path.join(carpeta, 'datos.json');
  await writeFile(ruta, JSON.stringify(DATOS_PRUEBA), 'utf8');
  process.env.DATOS_ARCHIVO = ruta;
  return {
    leer: async () => JSON.parse(await readFile(ruta, 'utf8')),
    limpiar: async () => {
      delete process.env.DATOS_ARCHIVO;
      await rm(carpeta, { recursive: true, force: true });
    },
  };
}

export function peticion(url, opciones = {}) {
  return new Request(`http://localhost${url}`, opciones);
}

export function peticionJson(url, metodo, cuerpo) {
  return peticion(url, {
    method: metodo,
    headers: { 'Content-Type': 'application/json' },
    body: typeof cuerpo === 'string' ? cuerpo : JSON.stringify(cuerpo),
  });
}

export const contexto = (id) => ({ params: Promise.resolve({ id }) });
