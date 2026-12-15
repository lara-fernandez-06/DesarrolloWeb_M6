import Link from 'next/link';
import BarraProgreso from '@/components/asignaturas/BarraProgreso';
import PuntoColor from '@/components/asignaturas/PuntoColor';
import { obtenerAsignaturas, obtenerSesiones } from '@/lib/datos';
import { hoyLocal, resumenAsignatura } from '@/lib/estadisticas';
import { formatearMinutos, plural } from '@/lib/formato';

// Siempre dinámica (SSR): depende de «hoy» y de las sesiones, que cambian.
export const dynamic = 'force-dynamic';

export const metadata = { title: 'Asignaturas' };

export default async function Asignaturas() {
  const hoy = hoyLocal();
  const [asignaturas, sesiones] = await Promise.all([obtenerAsignaturas(), obtenerSesiones()]);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-titulo text-3xl font-semibold">Asignaturas</h1>
      <ul className="grid gap-4 lg:grid-cols-2">
        {asignaturas.map((a) => {
          const resumen = resumenAsignatura(a, sesiones.filter((s) => s.asignaturaSlug === a.slug), hoy);
          return (
            <li key={a.slug} className="flex flex-col gap-4 rounded-tarjeta border border-linea p-5">
              <h2 className="flex items-center gap-2 font-titulo text-xl font-semibold">
                <PuntoColor color={a.color} />
                <Link href={`/asignaturas/${a.slug}`} className="hover:underline">
                  {a.nombre}
                </Link>
              </h2>
              <p className="text-sm text-tinta-suave">
                {formatearMinutos(resumen.total)} en {plural(resumen.numSesiones, 'sesión', 'sesiones')} · racha de{' '}
                {plural(resumen.racha, 'día')}
              </p>
              <BarraProgreso asignatura={a} resumen={resumen} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
