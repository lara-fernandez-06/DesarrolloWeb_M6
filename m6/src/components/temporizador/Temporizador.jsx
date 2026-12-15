'use client';

// Cliente: lleva la cuenta atrás (setInterval), la fase y la asignatura elegida,
// y guarda la sesión con POST /api/sesiones al acabar cada fase de trabajo.
// Qué fase viene después lo decide siguienteFase (lib/pomodoro.js).
import { useRouter } from 'next/navigation';
import { useEffect, useEffectEvent, useState } from 'react';
import { guardarSesion } from '@/lib/clienteApi';
import { DURACIONES_MIN, ESTADO_INICIAL, NOMBRES_FASE, formatearReloj, segundosDeFase, siguienteFase } from '@/lib/pomodoro';

const BOTON = 'rounded-full px-5 py-2.5 text-sm font-semibold';

export default function Temporizador({ asignaturas, inicial }) {
  const router = useRouter();
  const [slug, setSlug] = useState(inicial ?? asignaturas[0].slug);
  const [pomodoro, setPomodoro] = useState(ESTADO_INICIAL);
  const [restante, setRestante] = useState(segundosDeFase(ESTADO_INICIAL.fase));
  const [finEn, setFinEn] = useState(null); // momento (ms) en que acaba la fase; null = parado
  const [inicioTrabajo, setInicioTrabajo] = useState(null);
  const [anuncio, setAnuncio] = useState('');
  const [error, setError] = useState(null);

  const asignatura = asignaturas.find((a) => a.slug === slug);
  const corriendo = finEn !== null;

  async function guardar(inicio) {
    const resultado = await guardarSesion({ asignaturaSlug: slug, inicio, duracionMin: DURACIONES_MIN.trabajo });
    if (resultado.ok) {
      setError(null);
      setAnuncio((texto) => `${texto} Guardados ${DURACIONES_MIN.trabajo} min de ${asignatura.nombre}.`);
      router.refresh();
    } else {
      setError(resultado.error);
    }
  }

  function pasarA(siguiente, texto) {
    setPomodoro(siguiente);
    setRestante(segundosDeFase(siguiente.fase));
    setFinEn(null);
    setInicioTrabajo(null);
    setAnuncio(`${texto} Ahora toca ${NOMBRES_FASE[siguiente.fase].toLowerCase()} (${DURACIONES_MIN[siguiente.fase]} min).`);
  }

  // useEffectEvent: se llama desde el intervalo pero siempre ve el estado actual.
  const terminarFase = useEffectEvent(() => {
    pasarA(siguienteFase(pomodoro), `Fin de ${NOMBRES_FASE[pomodoro.fase].toLowerCase()}.`);
    if (pomodoro.fase === 'trabajo') guardar(inicioTrabajo);
  });

  // Se calcula con la hora real (finEn - ahora) para que no se retrase si la pestaña va lenta.
  useEffect(() => {
    if (finEn === null) return undefined;
    const intervalo = setInterval(() => {
      const quedan = (finEn - Date.now()) / 1000;
      if (quedan > 0) {
        setRestante(quedan);
      } else {
        clearInterval(intervalo);
        terminarFase();
      }
    }, 250);
    return () => clearInterval(intervalo);
  }, [finEn]);

  function empezar() {
    if (pomodoro.fase === 'trabajo' && inicioTrabajo === null) setInicioTrabajo(new Date().toISOString());
    setFinEn(Date.now() + restante * 1000);
    setAnuncio(`${NOMBRES_FASE[pomodoro.fase]} en marcha.`);
  }

  function pausar() {
    setRestante((finEn - Date.now()) / 1000);
    setFinEn(null);
    setAnuncio('En pausa.');
  }

  function reiniciar() {
    setFinEn(null);
    setInicioTrabajo(null);
    setRestante(segundosDeFase(pomodoro.fase));
    setAnuncio(`${NOMBRES_FASE[pomodoro.fase]} reiniciada.`);
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <label className="flex flex-col items-center gap-2">
        <span className="font-titulo text-lg font-semibold">¿Qué estudias?</span>
        <select
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          disabled={inicioTrabajo !== null}
          className="rounded-lg border border-linea bg-papel px-4 py-2 disabled:opacity-60"
        >
          {asignaturas.map((a) => (
            <option key={a.slug} value={a.slug}>
              {a.nombre}
            </option>
          ))}
        </select>
      </label>

      <div className="flex flex-col items-center gap-1">
        <p className="text-sm font-semibold tracking-wide text-tinta-suave uppercase">{NOMBRES_FASE[pomodoro.fase]}</p>
        <p className="font-reloj text-7xl font-semibold tabular-nums">
          <span className="sr-only">Tiempo restante: </span>
          {formatearReloj(restante)}
        </p>
        <p className="text-sm text-tinta-suave">Pomodoros completados: {pomodoro.completados}</p>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        {corriendo ? (
          <button type="button" onClick={pausar} className={`${BOTON} bg-tinta text-papel`}>
            Pausar
          </button>
        ) : (
          <button type="button" onClick={empezar} className={`${BOTON} bg-tomate text-tinta`}>
            Empezar
          </button>
        )}
        <button type="button" onClick={reiniciar} className={`${BOTON} border border-linea`}>
          Reiniciar
        </button>
        {pomodoro.fase !== 'trabajo' && (
          <button type="button" onClick={() => pasarA(siguienteFase(pomodoro), 'Descanso saltado.')} className={`${BOTON} border border-linea`}>
            Saltar descanso
          </button>
        )}
      </div>

      {/* Región viva: los lectores de pantalla leen cada cambio de fase. */}
      <p role="status" aria-live="polite" className="min-h-6 text-center text-tinta-suave">
        {anuncio}
      </p>
      {error && (
        <p role="alert" className="rounded-lg border border-aviso/40 px-4 py-2 text-sm text-aviso">
          {error}
        </p>
      )}
    </div>
  );
}
