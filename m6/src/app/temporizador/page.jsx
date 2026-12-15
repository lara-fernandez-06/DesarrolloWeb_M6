import Temporizador from '@/components/temporizador/Temporizador';
import { obtenerAsignaturas } from '@/lib/datos';

export const metadata = { title: 'Temporizador' };

/** Servidor: carga las asignaturas y se las pasa al temporizador, que es de cliente. */
export default async function PaginaTemporizador({ searchParams }) {
  const { asignatura } = await searchParams; // ?asignatura=slug la deja elegida
  const asignaturas = await obtenerAsignaturas();
  const inicial = asignaturas.some((a) => a.slug === asignatura) ? asignatura : undefined;

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-1">
        <h1 className="font-titulo text-3xl font-semibold">Temporizador</h1>
        <p className="text-tinta-suave">25 minutos de concentración y 5 de descanso; cada cuatro, uno largo de 15. Cada pomodoro terminado se guarda solo.</p>
      </header>
      <Temporizador asignaturas={asignaturas} inicial={inicial} />
    </div>
  );
}
