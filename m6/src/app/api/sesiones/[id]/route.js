import { NextResponse } from 'next/server';
import { borrarSesion } from '@/lib/datos';

/** DELETE /api/sesiones/:id → 204 sin cuerpo · 404 */
export async function DELETE(request, { params }) {
  const { id } = await params; // params es asíncrono
  const borrada = await borrarSesion(id);
  if (!borrada) {
    return NextResponse.json({ error: 'La sesión no existe' }, { status: 404 });
  }
  return new NextResponse(null, { status: 204 });
}
