import Link from 'next/link';
import { notFound } from 'next/navigation';
import BarraProgreso from '@/components/asignaturas/BarraProgreso';
import PuntoColor from '@/components/asignaturas/PuntoColor';
import HistorialSesiones from '@/components/sesiones/HistorialSesiones';
import Cifra from '@/components/ui/Cifra';
import EstadoVacio from '@/components/ui/EstadoVacio';
import { obtenerAsignatura, obtenerSesiones } from '@/lib/datos';
import { hoyLocal, resumenAsignatura } from '@/lib/estadisticas';
import { formatearMinutos, plural } from '@/lib/formato';

// Siempre dinámica (SSR): depende de «hoy» y de las sesiones, que cambian.
export const dynamic = 'force-dynamic';

/** Título de la pestaña con el nombre de la asignatura (metadatos dinámicos). */
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const asignatura = await obtenerAsignatura(slug);
  return { title: asignatura?.nombre ?? 'Asignatura no encontrada' };
}

export default async function DetalleAsignatura({ params }) {
  const { slug } = await params; // en Next 16 params es una Promise
  const asignatura = await obtenerAsignatura(slug);
  if (!asignatura) notFound(); // → not-found.jsx de esta carpeta

  const sesiones = await obtenerSesiones(slug);
  const resumen = resumenAsignatura(asignatura, sesiones, hoyLocal());
  const estudiar = `/temporizador?asignatura=${slug}`;

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="flex items-center gap-3 font-titulo text-3xl font-semibold">
          <PuntoColor color={asignatura.color} className="size-5" />
          {asignatura.nombre}
        </h1>
        <Link href={estudiar} className="rounded-full bg-tomate px-4 py-2 text-sm font-semibold text-tinta">
          Estudiar ahora
        </Link>
      </header>

      <section aria-label={`Resumen de ${asignatura.nombre}`} className="flex flex-col gap-6 rounded-tarjeta border border-linea p-5">
        <dl className="grid gap-6 sm:grid-cols-3">
          <Cifra etiqueta="Total" valor={formatearMinutos(resumen.total)} detalle={plural(resumen.numSesiones, 'sesión', 'sesiones')} />
          <Cifra etiqueta="Racha" valor={plural(resumen.racha, 'día')} />
          <Cifra etiqueta="Objetivo semanal" valor={`${resumen.porcentaje} %`} />
        </dl>
        <BarraProgreso asignatura={asignatura} resumen={resumen} />
      </section>

      <section aria-labelledby="titulo-historial" className="flex flex-col gap-4">
        <h2 id="titulo-historial" className="font-titulo text-2xl font-semibold">
          Historial
        </h2>
        {sesiones.length === 0 ? (
          <EstadoVacio titulo={`Aún no hay sesiones de ${asignatura.nombre}.`} enlace={{ href: estudiar, texto: 'Empezar el primer pomodoro' }} />
        ) : (
          <HistorialSesiones sesiones={sesiones} />
        )}
      </section>
    </div>
  );
}
