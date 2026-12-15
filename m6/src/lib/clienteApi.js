// Llamadas a la API desde los componentes de cliente. No lanzan errores:
// devuelven { ok: true } o { ok: false, error } con un mensaje para mostrar.

async function llamar(url, opciones) {
  try {
    const respuesta = await fetch(url, opciones);
    if (respuesta.ok) return { ok: true };
    const cuerpo = await respuesta.json().catch(() => ({}));
    return { ok: false, error: cuerpo.error ?? `Error ${respuesta.status} al hablar con el servidor.` };
  } catch {
    return { ok: false, error: 'No hay conexión con el servidor. Revisa tu red e inténtalo de nuevo.' };
  }
}

/** POST /api/sesiones */
export function guardarSesion(sesion) {
  return llamar('/api/sesiones', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(sesion),
  });
}

/** DELETE /api/sesiones/[id] */
export function borrarSesionApi(id) {
  return llamar(`/api/sesiones/${encodeURIComponent(id)}`, { method: 'DELETE' });
}
