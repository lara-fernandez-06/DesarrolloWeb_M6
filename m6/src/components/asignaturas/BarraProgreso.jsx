import { fondoDe } from '@/lib/colores';
import { formatearMinutos } from '@/lib/formato';

/** Progreso hacia el objetivo semanal, con texto (no solo color). */
export default function BarraProgreso({ asignatura, resumen }) {
  const texto = `${formatearMinutos(resumen.semana)} de ${formatearMinutos(asignatura.objetivoSemanalMin)}`;
  return (
    <div className="flex flex-col gap-1.5">
      <p className="flex justify-between text-sm">
        <span className="text-tinta-suave">Esta semana</span>
        <span className="font-semibold">{texto}</span>
      </p>
      <div
        role="progressbar"
        aria-label={`Objetivo semanal de ${asignatura.nombre}`}
        aria-valuenow={resumen.porcentaje}
        aria-valuetext={`${texto} (${resumen.porcentaje} %)`}
        className="h-2.5 overflow-hidden rounded-full bg-papel-hondo"
      >
        {/* El ancho es un porcentaje calculado: va en style porque no es una clase fija. */}
        <div className={`h-full ${fondoDe(asignatura.color)}`} style={{ width: `${resumen.porcentaje}%` }} />
      </div>
    </div>
  );
}
