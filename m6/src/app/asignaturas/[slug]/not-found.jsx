import EstadoVacio from '@/components/ui/EstadoVacio';

export default function AsignaturaNoEncontrada() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-titulo text-3xl font-semibold">Esa asignatura no existe</h1>
      <EstadoVacio titulo="Elige una de la barra lateral." enlace={{ href: '/asignaturas', texto: 'Ver todas' }} />
    </div>
  );
}
