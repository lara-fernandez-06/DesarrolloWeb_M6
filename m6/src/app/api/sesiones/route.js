import { NextResponse } from 'next/server';
import { crearSesion, obtenerAsignatura, obtenerSesiones } from '@/lib/datos';
import { detallesDeError, sesionNuevaSchema } from '@/lib/esquemas';

/** GET /api/sesiones?asignatura=slug → 200 { sesiones } · 404 si la asignatura no existe */
export async function GET(request) {
  const asignatura = new URL(request.url).searchParams.get('asignatura');
  if (asignatura && !(await obtenerAsignatura(asignatura))) {
    return NextResponse.json({ error: `La asignatura «${asignatura}» no existe` }, { status: 404 });
  }
  const sesiones = await obtenerSesiones(asignatura);
  return NextResponse.json({ sesiones });
}

/** POST /api/sesiones { asignaturaSlug, inicio, duracionMin } → 201 · 400 · 404 */
export async function POST(request) {
  let cuerpo;
  try {
    cuerpo = await request.json();
  } catch {
    return NextResponse.json({ error: 'El cuerpo debe ser JSON válido' }, { status: 400 });
  }

  const validacion = sesionNuevaSchema.safeParse(cuerpo);
  if (!validacion.success) {
    return NextResponse.json(
      { error: 'La sesión no es válida', detalles: detallesDeError(validacion.error) },
      { status: 400 },
    );
  }

  const sesion = await crearSesion(validacion.data);
  if (!sesion) {
    return NextResponse.json({ error: `La asignatura «${validacion.data.asignaturaSlug}» no existe` }, { status: 404 });
  }
  return NextResponse.json({ sesion }, { status: 201 });
}
