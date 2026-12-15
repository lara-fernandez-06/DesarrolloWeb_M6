// @vitest-environment jsdom
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Temporizador from '@/components/temporizador/Temporizador';

const refresh = vi.fn();
vi.mock('next/navigation', () => ({ useRouter: () => ({ refresh }) }));

const ASIGNATURAS = [
  { slug: 'matematicas', nombre: 'Matemáticas', color: 'marea', objetivoSemanalMin: 300 },
  { slug: 'historia', nombre: 'Historia', color: 'mostaza', objetivoSemanalMin: 180 },
];
const AHORA = new Date('2026-12-15T10:00:00.000Z');
const VEINTICINCO_MIN = 25 * 60 * 1000;

const json = (cuerpo, status) =>
  new Response(JSON.stringify(cuerpo), { status, headers: { 'Content-Type': 'application/json' } });

/** fetch falso: el POST responde lo que diga el test. */
function simularApi(respuestaPost) {
  const fetchFalso = vi.fn(async () => respuestaPost());
  vi.stubGlobal('fetch', fetchFalso);
  return fetchFalso;
}

function llamadasPost(fetchFalso) {
  return fetchFalso.mock.calls.filter(([, opciones]) => opciones?.method === 'POST');
}

function preparar() {
  const usuario = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
  render(<Temporizador asignaturas={ASIGNATURAS} inicial="historia" />);
  return usuario;
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(AHORA);
  refresh.mockClear();
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('Temporizador', () => {
  it('empieza en 25:00 y al pulsar «Empezar» aparece «Pausar»', async () => {
    simularApi(() => json({}, 201));
    const usuario = preparar();
    expect(screen.getByText('25:00')).toBeInTheDocument();

    await usuario.click(screen.getByRole('button', { name: 'Empezar' }));

    expect(screen.getByRole('button', { name: 'Pausar' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Empezar' })).not.toBeInTheDocument();
    await act(() => vi.advanceTimersByTimeAsync(60_000));
    expect(screen.getByText('24:00')).toBeInTheDocument();
  });

  it('al acabar el trabajo hace un POST con la asignatura, el inicio y 25 minutos', async () => {
    const fetchFalso = simularApi(() =>
      json({ sesion: { id: 'nueva', asignaturaSlug: 'historia', inicio: AHORA.toISOString(), duracionMin: 25 } }, 201),
    );
    const usuario = preparar();

    await usuario.click(screen.getByRole('button', { name: 'Empezar' }));
    await act(() => vi.advanceTimersByTimeAsync(VEINTICINCO_MIN));

    const posts = llamadasPost(fetchFalso);
    expect(posts).toHaveLength(1);
    expect(posts[0][0]).toBe('/api/sesiones');
    expect(JSON.parse(posts[0][1].body)).toEqual({
      asignaturaSlug: 'historia',
      inicio: '2026-12-15T10:00:00.000Z',
      duracionMin: 25,
    });
    expect(await screen.findByRole('status')).toHaveTextContent('Guardados 25 min de Historia.');
    expect(refresh).toHaveBeenCalledTimes(1);
  });

  it('anuncia el cambio a descanso corto en la región viva', async () => {
    simularApi(() => json({ sesion: {} }, 201));
    const usuario = preparar();

    await usuario.click(screen.getByRole('button', { name: 'Empezar' }));
    await act(() => vi.advanceTimersByTimeAsync(VEINTICINCO_MIN));

    expect(screen.getByRole('status')).toHaveTextContent('Fin de concentración. Ahora toca descanso corto (5 min).');
    expect(screen.getByText('05:00')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Empezar' })).toBeInTheDocument();
  });

  it('si la API responde con error, muestra su mensaje como alerta', async () => {
    simularApi(() => json({ error: 'Modo demo: las sesiones no se guardan en esta versión online.' }, 503));
    const usuario = preparar();

    await usuario.click(screen.getByRole('button', { name: 'Empezar' }));
    await act(() => vi.advanceTimersByTimeAsync(VEINTICINCO_MIN));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Modo demo: las sesiones no se guardan en esta versión online.',
    );
    expect(refresh).not.toHaveBeenCalled();
  });

  it('pausar detiene la cuenta y no guarda nada', async () => {
    const fetchFalso = simularApi(() => json({}, 201));
    const usuario = preparar();

    await usuario.click(screen.getByRole('button', { name: 'Empezar' }));
    await act(() => vi.advanceTimersByTimeAsync(10_000));
    await usuario.click(screen.getByRole('button', { name: 'Pausar' }));
    await act(() => vi.advanceTimersByTimeAsync(VEINTICINCO_MIN));

    expect(screen.getByText('24:50')).toBeInTheDocument();
    expect(llamadasPost(fetchFalso)).toHaveLength(0);
  });

  it('no deja cambiar de asignatura con un pomodoro empezado', async () => {
    simularApi(() => json({}, 201));
    const usuario = preparar();
    const selector = screen.getByRole('combobox', { name: '¿Qué estudias?' });
    expect(selector).toHaveValue('historia');

    await usuario.click(screen.getByRole('button', { name: 'Empezar' }));

    expect(selector).toBeDisabled();
  });

  it('cuenta los pomodoros completados', async () => {
    simularApi(() => json({}, 201));
    const usuario = preparar();
    expect(screen.getByText('Pomodoros completados: 0')).toBeInTheDocument();

    await usuario.click(screen.getByRole('button', { name: 'Empezar' }));
    await act(() => vi.advanceTimersByTimeAsync(VEINTICINCO_MIN));

    expect(screen.getByText('Pomodoros completados: 1')).toBeInTheDocument();
  });
});
