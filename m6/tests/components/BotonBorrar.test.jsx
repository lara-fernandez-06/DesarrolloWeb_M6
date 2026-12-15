// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import BotonBorrar from '@/components/sesiones/BotonBorrar';

const refresh = vi.fn();
vi.mock('next/navigation', () => ({ useRouter: () => ({ refresh }) }));

const DESCRIPCION = 'sesión de 25 min del 14 de diciembre a las 17:00';

beforeEach(() => refresh.mockClear());
afterEach(() => vi.unstubAllGlobals());

describe('BotonBorrar', () => {
  it('pide confirmación y, al confirmar, hace DELETE y refresca la página', async () => {
    const fetchFalso = vi.fn(async () => new Response(null, { status: 204 }));
    vi.stubGlobal('fetch', fetchFalso);
    const usuario = userEvent.setup();
    render(<BotonBorrar id="s-7" descripcion={DESCRIPCION} />);

    await usuario.click(screen.getByRole('button', { name: `Borrar ${DESCRIPCION}` }));
    expect(fetchFalso).not.toHaveBeenCalled();

    await usuario.click(screen.getByRole('button', { name: `Confirmar: borrar ${DESCRIPCION}` }));

    expect(fetchFalso).toHaveBeenCalledWith('/api/sesiones/s-7', { method: 'DELETE' });
    expect(refresh).toHaveBeenCalledTimes(1);
  });

  it('cancelar vuelve al botón inicial sin llamar a la API', async () => {
    const fetchFalso = vi.fn();
    vi.stubGlobal('fetch', fetchFalso);
    const usuario = userEvent.setup();
    render(<BotonBorrar id="s-7" descripcion={DESCRIPCION} />);

    await usuario.click(screen.getByRole('button', { name: `Borrar ${DESCRIPCION}` }));
    await usuario.click(screen.getByRole('button', { name: 'Cancelar' }));

    expect(screen.getByRole('button', { name: `Borrar ${DESCRIPCION}` })).toBeInTheDocument();
    expect(fetchFalso).not.toHaveBeenCalled();
  });

  it('muestra el error de la API (modo demo) como alerta', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () =>
        Response.json({ error: 'Modo demo: las sesiones no se guardan en esta versión online.' }, { status: 503 }),
      ),
    );
    const usuario = userEvent.setup();
    render(<BotonBorrar id="s-7" descripcion={DESCRIPCION} />);

    await usuario.click(screen.getByRole('button', { name: `Borrar ${DESCRIPCION}` }));
    await usuario.click(screen.getByRole('button', { name: `Confirmar: borrar ${DESCRIPCION}` }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Modo demo: las sesiones no se guardan en esta versión online.',
    );
    expect(refresh).not.toHaveBeenCalled();
  });

  it('si no hay red, lo explica', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Promise.reject(new TypeError('Failed to fetch'))));
    const usuario = userEvent.setup();
    render(<BotonBorrar id="s-7" descripcion={DESCRIPCION} />);

    await usuario.click(screen.getByRole('button', { name: `Borrar ${DESCRIPCION}` }));
    await usuario.click(screen.getByRole('button', { name: `Confirmar: borrar ${DESCRIPCION}` }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No hay conexión con el servidor. Revisa tu red e inténtalo de nuevo.',
    );
  });
});
