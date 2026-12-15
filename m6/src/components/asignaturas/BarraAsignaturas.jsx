import EnlaceNav from '@/components/nav/EnlaceNav';
import PuntoColor from './PuntoColor';

const ENLACE = 'flex items-center gap-2 rounded-lg px-3 py-2 text-sm whitespace-nowrap';
const ACTIVO = 'bg-papel-hondo font-semibold';
const INACTIVO = 'hover:bg-papel-hondo';

/** Barra lateral del layout de asignaturas. En móvil es una fila que se desplaza. */
export default function BarraAsignaturas({ asignaturas }) {
  return (
    <nav aria-label="Asignaturas">
      <ul className="flex gap-2 overflow-x-auto pb-2 md:flex-col">
        <li>
          <EnlaceNav href="/asignaturas" exacto className={ENLACE} claseActiva={ACTIVO} claseInactiva={INACTIVO}>
            Todas
          </EnlaceNav>
        </li>
        {asignaturas.map((a) => (
          <li key={a.slug}>
            <EnlaceNav href={`/asignaturas/${a.slug}`} className={ENLACE} claseActiva={ACTIVO} claseInactiva={INACTIVO}>
              <PuntoColor color={a.color} />
              {a.nombre}
            </EnlaceNav>
          </li>
        ))}
      </ul>
    </nav>
  );
}
