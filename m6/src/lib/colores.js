// Tailwind solo genera las clases que aparecen escritas enteras en el código,
// así que no vale `bg-${color}`: se escribe la lista completa.
const FONDOS = {
  salvia: 'bg-salvia',
  lavanda: 'bg-lavanda',
  mostaza: 'bg-mostaza',
  marea: 'bg-marea',
};

/** Clase de fondo del color de una asignatura (tomate si no se conoce). */
export function fondoDe(color) {
  return FONDOS[color] ?? 'bg-tomate';
}
