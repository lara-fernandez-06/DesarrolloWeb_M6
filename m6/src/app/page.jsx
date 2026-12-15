import Link from 'next/link';
import Cifra from '@/components/ui/Cifra';
import { obtenerSesiones } from '@/lib/datos';
import { calcularRacha, hoyLocal, minutosSemana } from '@/lib/estadisticas';
import { formatearMinutos, plural } from '@/lib/formato';

// Siempre dinámica (SSR): depende de «hoy» y de las sesiones, que cambian.
export const dynamic = 'force-dynamic';

export default async function Inicio() {
  const hoy = hoyLocal();
  const sesiones = await obtenerSesiones();
  const racha = calcularRacha(sesiones, hoy);

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-4">
        <h1 className="max-w-2xl font-titulo text-4xl leading-tight font-semibold sm:text-5xl">
          Estudias, se registra <span className="text-tomate">y lo ves.</span>
        </h1>
        <p className="max-w-xl text-tinta-suave">
          Elige una asignatura, haz pomodoros de 25 minutos y cada uno se guarda solo en tu historial.
        </p>
        <Link href="/temporizador" className="self-start rounded-full bg-tomate px-5 py-2.5 font-semibold text-tinta">
          Empezar un pomodoro
        </Link>
      </section>

      <section aria-label="Resumen" className="rounded-tarjeta border border-linea p-5">
        <dl className="grid gap-6 sm:grid-cols-2">
          <Cifra etiqueta="Esta semana" valor={formatearMinutos(minutosSemana(sesiones, hoy))} detalle="de lunes a domingo" />
          <Cifra etiqueta="Racha" valor={plural(racha, 'día')} detalle={racha > 0 ? '¡No la rompas hoy!' : 'Hoy es buen día para empezar una.'} />
        </dl>
      </section>

      <Link href="/asignaturas" className="self-start text-tomate hover:underline">
        Ver mis asignaturas →
      </Link>
    </div>
  );
}
