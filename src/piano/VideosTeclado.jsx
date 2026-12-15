import { useRef, useState } from 'react';
import Video from '../componentes/Video';
import Teclado from './Teclado';

// El nombre corto que va escrito en la tecla: `tecla` si el video lo tiene, si no el compositor
// (lo que está antes de « · » en el título).
export const etiquetaTecla = (v) => v.tecla || v.titulo.split(' · ')[0];

// Videos como carrusel: arriba se ve uno solo, grande; abajo, un teclado donde cada blanca con nombre es un
// video. Al tocarla suena su nota y la cinta se desliza hasta ese video. También se pasa con las flechas,
// deslizando con el dedo sobre el video o con los botones de los costados.
export default function VideosTeclado({ lista }) {
  const [actual, setActual] = useState(0);
  const inicioToque = useRef(null);
  const n = lista.length;
  const total = Math.max(8, n + 3); // unas teclas de más a los costados, para que parezca un teclado
  const primera = Math.floor((total - n) / 2);
  const etiquetas = Array.from({ length: total }, (_, k) => (lista[k - primera] ? etiquetaTecla(lista[k - primera]) : null));

  const ir = (i) => setActual((i + n) % n);

  return (
    <div
      className="vt"
      role="region"
      aria-roledescription="carrusel"
      aria-label="Videos"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') ir(actual + 1);
        if (e.key === 'ArrowLeft') ir(actual - 1);
      }}
    >
      <div
        className="vt-escenario"
        onPointerDown={(e) => {
          inicioToque.current = e.clientX;
        }}
        onPointerUp={(e) => {
          const dx = e.clientX - (inicioToque.current ?? e.clientX);
          if (Math.abs(dx) > 60) ir(actual + (dx < 0 ? 1 : -1));
          inicioToque.current = null;
        }}
      >
        <div className="vt-cinta" style={{ transform: `translateX(${-actual * 100}%)` }}>
          {lista.map((v, i) => (
            // Al salir de un video se vuelve a armar (con la key), así deja de sonar si estaba reproduciéndose.
            <div
              key={`${v.id}-${i === actual}`}
              className="vt-diapositiva"
              aria-hidden={i !== actual}
              inert={i !== actual}
            >
              <Video video={v} />
            </div>
          ))}
        </div>
      </div>

      <div className="vt-control">
        <button type="button" className="vt-flecha" onClick={() => ir(actual - 1)} aria-label="Video anterior">
          ‹
        </button>
        <p className="vt-cuenta" aria-live="polite">
          {actual + 1} / {n}
        </p>
        <button type="button" className="vt-flecha" onClick={() => ir(actual + 1)} aria-label="Video siguiente">
          ›
        </button>
      </div>

      <Teclado
        desde={60}
        blancas={total}
        etiquetas={etiquetas}
        activa={primera + actual}
        etiqueta="Elegí un video"
        className="vt-teclado"
        onTecla={(t) => {
          if (!t.negra && lista[t.indice - primera]) setActual(t.indice - primera);
        }}
      />
    </div>
  );
}
