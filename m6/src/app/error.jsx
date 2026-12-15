'use client';

// Next exige que los error.jsx sean componentes de cliente.
import PanelError from '@/components/ui/PanelError';

export default function ErrorRaiz({ reset }) {
  return <PanelError reset={reset} titulo="Algo ha fallado" />;
}
