'use client';

// Cliente porque lo usan los error.jsx, que Next exige que sean de cliente.
// reset() vuelve a intentar pintar la parte de la página que falló.
export default function PanelError({ reset, titulo }) {
  return (
    <div role="alert" className="flex flex-col items-start gap-4 rounded-tarjeta border border-aviso/40 p-6">
      <h2 className="font-titulo text-2xl font-semibold">{titulo}</h2>
      <p className="text-tinta-suave">No hemos podido leer tus sesiones de estudio. Prueba otra vez.</p>
      <button type="button" onClick={reset} className="rounded-full bg-tinta px-4 py-2 text-sm font-semibold text-papel">
        Reintentar
      </button>
    </div>
  );
}
