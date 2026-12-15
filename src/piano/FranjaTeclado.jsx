import { useEffect, useRef, useState } from 'react';
import { armarTeclas } from './Teclado';

// Una tira fina de teclas, de adorno (no se toca). Llena el ancho que tenga con teclas de `ancho` px.
// - progreso: las blancas se iluminan con el color de acento a medida que se baja por la página.
// - arpegio: al pasar el mouse por la tarjeta que la contiene, las teclas se iluminan de izquierda a derecha.
export default function FranjaTeclado({ ancho = 14, progreso = false, arpegio = false, className = '' }) {
  const caja = useRef(null);
  const [cantidad, setCantidad] = useState(0);

  useEffect(() => {
    const medir = () => setCantidad(Math.ceil((caja.current?.clientWidth || 0) / ancho) + 1);
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(caja.current);
    return () => ro.disconnect();
  }, [ancho]);

  // El avance se guarda en una variable CSS: así no se vuelve a dibujar todo en cada scroll.
  useEffect(() => {
    if (!progreso) return undefined;
    let cuadro = 0;
    const medir = () => {
      cuadro = 0;
      const alto = document.documentElement.scrollHeight - window.innerHeight;
      caja.current?.style.setProperty('--avance', alto > 0 ? Math.min(1, window.scrollY / alto) : 0);
    };
    const pedir = () => {
      if (!cuadro) cuadro = requestAnimationFrame(medir);
    };
    medir();
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    return () => {
      cancelAnimationFrame(cuadro);
      window.removeEventListener('scroll', pedir);
      window.removeEventListener('resize', pedir);
    };
  }, [progreso]);

  // Empieza en un do, así la tira arranca con el dibujo de dos negras y tres negras.
  const { blancas, negras } = armarTeclas(48, cantidad);
  const clases = ['franja'];
  if (progreso) clases.push('franja--progreso');
  if (arpegio) clases.push('franja--arpegio');

  return (
    <div ref={caja} className={`${clases.join(' ')} ${className}`} style={{ '--tecla': `${ancho}px` }} aria-hidden="true">
      {blancas.map((b) => (
        <span key={b.midi} className="franja-blanca" style={{ '--i': b.indice }} />
      ))}
      {negras.map((n) => (
        <span key={n.midi} className="franja-negra" style={{ left: `${n.posicion * ancho}px` }} />
      ))}
    </div>
  );
}
