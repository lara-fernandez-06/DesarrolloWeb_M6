'use client';

// Cliente solo para leer la ruta actual (usePathname) y marcar el enlace activo.
// El resto de la navegación se pinta en el servidor.
import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Activo si estamos en esa ruta o en una subruta (salvo "/" y los `exacto`). */
export default function EnlaceNav({ href, exacto = false, className, claseActiva, claseInactiva, children }) {
  const ruta = usePathname();
  const activo = exacto || href === '/' ? ruta === href : ruta === href || ruta.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={activo ? 'page' : undefined}
      className={`${className} ${activo ? claseActiva : claseInactiva}`}
    >
      {children}
    </Link>
  );
}
