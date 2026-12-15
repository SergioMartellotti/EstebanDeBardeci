import { useEffect, useRef, useState } from 'react';
import Teclado from './Teclado';

// Teclado de lado a lado arriba del pie. Entran tantas blancas como quepan de unos 40 px, centradas en el
// do central; en un celular queda una octava y media, en una pantalla grande cinco o seis.
export default function TecladoPie() {
  const caja = useRef(null);
  const [blancas, setBlancas] = useState(15);

  useEffect(() => {
    const medir = () => setBlancas(Math.max(8, Math.round((caja.current?.clientWidth || 600) / 40)));
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(caja.current);
    return () => ro.disconnect();
  }, []);

  // Arranca en el do que deja el do central (60) más o menos en el medio.
  const octavasAntes = Math.floor(blancas / 14);
  const desde = 60 - 12 * Math.max(1, octavasAntes);

  return (
    <div ref={caja} className="pie-teclado">
      <Teclado desde={desde} blancas={blancas} variante="tema" enfocable={false} etiqueta="Teclado para tocar" />
      <p className="pie-teclado-nota">Tocá: cada tecla suena. Con el dedo se puede deslizar.</p>
    </div>
  );
}
