import { fechaYHora, formatearMinutos } from '@/lib/formato';
import BotonBorrar from './BotonBorrar';

/** Lista de sesiones (ya vienen de la más reciente a la más antigua). */
export default function HistorialSesiones({ sesiones }) {
  return (
    <ul className="divide-y divide-linea">
      {sesiones.map((sesion) => {
        const cuando = fechaYHora(sesion.inicio);
        const duracion = formatearMinutos(sesion.duracionMin);
        return (
          <li key={sesion.id} className="flex items-center justify-between gap-3 py-3">
            <p>
              <span className="font-semibold">{duracion}</span>
              <span className="text-tinta-suave"> · {cuando}</span>
            </p>
            <BotonBorrar id={sesion.id} descripcion={`sesión de ${duracion} del ${cuando}`} />
          </li>
        );
      })}
    </ul>
  );
}
