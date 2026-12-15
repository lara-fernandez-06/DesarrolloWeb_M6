import Link from 'next/link';

/** Mensaje para cuando no hay nada que mostrar, con un enlace para salir de ahí. */
export default function EstadoVacio({ titulo, children, enlace }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-tarjeta border border-dashed border-linea p-6">
      <p className="font-titulo text-lg font-semibold">{titulo}</p>
      {children && <p className="text-tinta-suave">{children}</p>}
      {enlace && (
        <Link href={enlace.href} className="rounded-full bg-tomate px-4 py-2 text-sm font-semibold text-tinta">
          {enlace.texto}
        </Link>
      )}
    </div>
  );
}
