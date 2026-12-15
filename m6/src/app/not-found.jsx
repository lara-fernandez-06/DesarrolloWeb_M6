import EstadoVacio from '@/components/ui/EstadoVacio';

export const metadata = { title: 'Página no encontrada' };

export default function NoEncontrada() {
  return (
    <div className="flex max-w-xl flex-col gap-6">
      <h1 className="font-titulo text-3xl font-semibold">Esta página se ha ido de descanso largo</h1>
      <EstadoVacio titulo="No hemos encontrado lo que buscabas." enlace={{ href: '/', texto: 'Volver al inicio' }} />
    </div>
  );
}
