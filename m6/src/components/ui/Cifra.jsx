/** Un número destacado con su etiqueta: «Racha · 6 días». */
export default function Cifra({ etiqueta, valor, detalle }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-sm text-tinta-suave">{etiqueta}</dt>
      <dd className="font-titulo text-3xl font-semibold leading-tight">{valor}</dd>
      {detalle && <dd className="text-sm text-tinta-suave">{detalle}</dd>}
    </div>
  );
}
