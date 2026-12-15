/** Se muestra mientras el servidor prepara la página de la asignatura. */
export default function CargandoAsignatura() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true">
      <p role="status" className="text-tinta-suave">
        Cargando la asignatura…
      </p>
      <div aria-hidden="true" className="h-40 animate-pulse rounded-tarjeta bg-papel-hondo" />
      <div aria-hidden="true" className="h-64 animate-pulse rounded-tarjeta bg-papel-hondo" />
    </div>
  );
}
