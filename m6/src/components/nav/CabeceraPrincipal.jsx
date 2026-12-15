import Link from 'next/link';
import EnlaceNav from './EnlaceNav';

const SECCIONES = [
  { href: '/', texto: 'Inicio' },
  { href: '/asignaturas', texto: 'Asignaturas' },
  { href: '/temporizador', texto: 'Temporizador' },
];

export default function CabeceraPrincipal() {
  return (
    <header className="border-b border-linea">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <Link href="/" className="flex items-center gap-2 font-titulo text-xl font-semibold">
          <span aria-hidden="true" className="size-4 rounded-full bg-tomate" />
          Tomate
        </Link>
        <nav aria-label="Principal">
          <ul className="flex gap-1">
            {SECCIONES.map(({ href, texto }) => (
              <li key={href}>
                <EnlaceNav
                  href={href}
                  className="block rounded-full px-3 py-1.5 text-sm"
                  claseActiva="bg-tinta font-semibold text-papel"
                  claseInactiva="text-tinta-suave hover:bg-papel-hondo"
                >
                  {texto}
                </EnlaceNav>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
