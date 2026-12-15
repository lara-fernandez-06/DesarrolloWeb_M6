import BarraAsignaturas from '@/components/asignaturas/BarraAsignaturas';
import { obtenerAsignaturas } from '@/lib/datos';

/** Layout anidado: la barra lateral se mantiene en /asignaturas y en /asignaturas/[slug]. */
export default async function LayoutAsignaturas({ children }) {
  const asignaturas = await obtenerAsignaturas();
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
      <aside className="min-w-0">
        <BarraAsignaturas asignaturas={asignaturas} />
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
