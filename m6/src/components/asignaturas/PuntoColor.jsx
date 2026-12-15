import { fondoDe } from '@/lib/colores';

/** Círculo con el color de la asignatura (decorativo: el nombre siempre va al lado). */
export default function PuntoColor({ color, className = 'size-3' }) {
  return <span aria-hidden="true" className={`inline-block shrink-0 rounded-full ${fondoDe(color)} ${className}`} />;
}
