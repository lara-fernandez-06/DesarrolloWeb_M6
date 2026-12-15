'use client';

// Next exige que los error.jsx sean componentes de cliente.
import PanelError from '@/components/ui/PanelError';

export default function ErrorAsignatura({ reset }) {
  return <PanelError reset={reset} titulo="No se pudo cargar la asignatura" />;
}
