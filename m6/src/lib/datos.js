// Único módulo que lee y modifica los datos. Solo se usa en el servidor
// (páginas y Route Handlers).
//
// Como en el tema (sección 9), los datos viven en memoria del servidor: se
// cargan de data/datos.json al arrancar y los cambios se pierden al reiniciar.
// Se guardan en globalThis y no en una variable del módulo, porque Next empaqueta
// por separado las páginas y los Route Handlers y cada paquete tendría su propia
// copia: lo que se creara por la API no aparecería en las páginas.
import datosIniciales from '../../data/datos.json';

/**
 * @typedef {Object} Asignatura
 * @property {string} slug
 * @property {string} nombre
 * @property {'salvia' | 'lavanda' | 'mostaza' | 'marea'} color nombre de un color de @theme
 * @property {number} objetivoSemanalMin
 */

/**
 * @typedef {Object} Sesion
 * @property {string} id
 * @property {string} asignaturaSlug
 * @property {string} inicio instante ISO en UTC
 * @property {number} duracionMin
 */

// structuredClone: una copia, para no modificar el JSON importado.
const almacen = globalThis;
const datos = (almacen.__datosTomate ??= structuredClone(datosIniciales));

/** @returns {Promise<Asignatura[]>} */
export async function obtenerAsignaturas() {
  return datos.asignaturas;
}

/** @returns {Promise<Asignatura | null>} */
export async function obtenerAsignatura(slug) {
  return datos.asignaturas.find((a) => a.slug === slug) ?? null;
}

/**
 * Sesiones de la más reciente a la más antigua; opcionalmente de una asignatura.
 * @returns {Promise<Sesion[]>}
 */
export async function obtenerSesiones(asignaturaSlug) {
  return datos.sesiones
    .filter((s) => !asignaturaSlug || s.asignaturaSlug === asignaturaSlug)
    .sort((a, b) => b.inicio.localeCompare(a.inicio));
}

/**
 * Crea una sesión con un id nuevo. Devuelve null si la asignatura no existe.
 * @returns {Promise<Sesion | null>}
 */
export async function crearSesion(nueva) {
  if (!datos.asignaturas.some((a) => a.slug === nueva.asignaturaSlug)) return null;
  const sesion = { id: crypto.randomUUID(), ...nueva };
  datos.sesiones.push(sesion);
  return sesion;
}

/** Borra una sesión. Devuelve false si no existía. */
export async function borrarSesion(id) {
  const posicion = datos.sesiones.findIndex((s) => s.id === id);
  if (posicion === -1) return false;
  datos.sesiones.splice(posicion, 1);
  return true;
}
