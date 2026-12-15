'use client';

// Cliente: guarda en el estado si estamos confirmando, llama a
// DELETE /api/sesiones/[id] y refresca los Server Components con router.refresh().
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { borrarSesionApi } from '@/lib/clienteApi';

const BOTON = 'rounded-full border border-linea px-3 py-1 text-sm disabled:opacity-60';

export default function BotonBorrar({ id, descripcion }) {
  const router = useRouter();
  const [confirmando, setConfirmando] = useState(false);
  const [borrando, setBorrando] = useState(false);
  const [error, setError] = useState(null);

  async function borrar() {
    setBorrando(true);
    setError(null);
    const resultado = await borrarSesionApi(id);
    setBorrando(false);
    setConfirmando(false);
    if (resultado.ok) router.refresh();
    else setError(resultado.error);
  }

  return (
    <div className="flex flex-col items-end gap-1">
      {confirmando ? (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={borrar}
            disabled={borrando}
            aria-label={`Confirmar: borrar ${descripcion}`}
            className={`${BOTON} border-aviso bg-aviso font-semibold text-papel`}
          >
            {borrando ? 'Borrando…' : 'Sí, borrar'}
          </button>
          <button type="button" onClick={() => setConfirmando(false)} disabled={borrando} className={BOTON}>
            Cancelar
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setConfirmando(true)}
          aria-label={`Borrar ${descripcion}`}
          className={`${BOTON} text-tinta-suave hover:text-aviso`}
        >
          Borrar
        </button>
      )}
      {error && (
        <p role="alert" className="text-right text-sm text-aviso">
          {error}
        </p>
      )}
    </div>
  );
}
