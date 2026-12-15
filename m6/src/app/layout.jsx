import CabeceraPrincipal from '@/components/nav/CabeceraPrincipal';
import './globals.css';

export const metadata = {
  title: 'Tomate · Pomodoro de estudio',
  description: 'Registra tus sesiones de estudio con un temporizador Pomodoro y mira tu progreso por asignatura.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="flex min-h-dvh flex-col">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:bg-tinta focus:px-4 focus:py-2 focus:text-papel"
        >
          Saltar al contenido
        </a>
        <CabeceraPrincipal />
        <main id="contenido" className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
