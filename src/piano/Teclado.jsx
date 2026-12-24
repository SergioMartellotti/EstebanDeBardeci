import { useEffect, useRef, useState } from 'react';
import { nombreNota, tocar } from './sonido';

// Geometría de un teclado real: las negras miden 58 % del ancho de una blanca y 62 % del largo, y no van
// centradas en la unión de las blancas: do♯ y fa♯ se corren a la izquierda, re♯ y la♯ a la derecha.
export const NEGRA_ANCHO = 0.58;
export const NEGRA_LARGO = 0.62;
const BLANCAS = [0, 2, 4, 5, 7, 9, 11];
const CORRIMIENTO = { 1: -0.1, 3: 0.1, 6: -0.12, 8: 0, 10: 0.12 };
const semitono = (midi) => ((midi % 12) + 12) % 12;

// Blancas consecutivas desde `desde` (que tiene que ser una blanca) y las negras que caen entre ellas.
// `posicion` de cada negra está medida en anchos de blanca desde el borde izquierdo.
export function armarTeclas(desde, cantidad) {
  const blancas = [];
  for (let midi = desde; blancas.length < cantidad; midi += 1) {
    if (BLANCAS.includes(semitono(midi))) blancas.push({ midi, indice: blancas.length });
  }
  const negras = [];
  blancas.slice(0, -1).forEach((b) => {
    const s = semitono(b.midi + 1);
    if (s in CORRIMIENTO) {
      negras.push({ midi: b.midi + 1, posicion: b.indice + 1 + CORRIMIENTO[s] - NEGRA_ANCHO / 2 });
    }
  });
  return { blancas, negras };
}

// Mapa del teclado de la compu, como en los programas de música: A S D F… blancas, W E T Y U negras.
// Alcanza para una octava, de do a do.
const TECLAS_PC = { a: 0, w: 1, s: 2, e: 3, d: 4, f: 5, t: 6, g: 7, y: 8, h: 9, u: 10, j: 11, k: 12 };
export const letraDe = (salto) => Object.keys(TECLAS_PC).find((l) => TECLAS_PC[l] === salto)?.toUpperCase();

// Los teclados que se ven en este momento. Las letras tocan solo el último que apareció: así no suenan dos
// a la vez ni suena uno que quedó fuera de la pantalla.
const enPantalla = [];

// Si se está escribiendo (el formulario de contacto), las letras son letras. Los radios de la botonera no cuentan.
const escribiendo = (e) =>
  e.target instanceof Element &&
  Boolean(e.target.closest('input:not([type="radio"], [type="checkbox"], [type="button"]), textarea, select, [contenteditable]'));

/**
 * Un teclado que se toca con el mouse, con el dedo (se puede deslizar) o con el teclado.
 * - variante 'linea': como un dibujo de línea (blancas con contorno, negras gris oscuro).
 * - variante 'tema': con los colores de la paleta, para fondos oscuros.
 * - variante 'piano': blancas marfil y negras con brillo, para el piano de una octava.
 * - teclasPc: también se toca con las letras de la compu, desde la nota `desdePc`.
 * - rotulos: qué va escrito en las teclas que tienen letra ('letras', 'notas' o 'lisas').
 * - etiquetas: texto vertical en algunas blancas (por ejemplo, el nombre de un video).
 * - activa: índice de la blanca que queda marcada.
 */
export default function Teclado({
  desde = 60,
  blancas: cantidad = 15,
  variante = 'linea',
  etiquetas = [],
  activa,
  onTecla,
  sonido = true,
  teclasPc = false,
  desdePc = desde,
  rotulos = 'lisas',
  enfocable = true,
  etiqueta = 'Teclado',
  className = '',
}) {
  // Con Tab se llega a las blancas; si hay etiquetas, solo a las que tienen una (las demás solo suenan).
  const conTab = (texto) => enfocable && (etiquetas.length === 0 || Boolean(texto));
  const { blancas, negras } = armarTeclas(desde, cantidad);
  const [pulsadas, setPulsadas] = useState(() => new Set());
  const abajo = useRef(false);
  const caja = useRef(null);

  const pulsar = (tecla) => {
    if (sonido) tocar(tecla.midi);
    setPulsadas((p) => new Set(p).add(tecla.midi));
    onTecla?.(tecla);
  };
  const soltar = (tecla) =>
    setPulsadas((p) => {
      if (!p.has(tecla.midi)) return p;
      const n = new Set(p);
      n.delete(tecla.midi);
      return n;
    });

  useEffect(() => {
    const arriba = () => {
      abajo.current = false;
    };
    window.addEventListener('pointerup', arriba);
    window.addEventListener('pointercancel', arriba);
    return () => {
      window.removeEventListener('pointerup', arriba);
      window.removeEventListener('pointercancel', arriba);
    };
  }, []);

  // Teclado de la compu (solo donde se pide).
  const pulsarRef = useRef(pulsar);
  pulsarRef.current = pulsar;
  const soltarRef = useRef(soltar);
  soltarRef.current = soltar;
  useEffect(() => {
    if (!teclasPc) return undefined;
    const yo = caja.current;
    const quitar = () => {
      const i = enPantalla.indexOf(yo);
      if (i >= 0) enPantalla.splice(i, 1);
    };
    const observador = new IntersectionObserver(
      ([entrada]) => {
        quitar();
        if (entrada.isIntersecting) enPantalla.push(yo);
      },
      { threshold: 0.4 },
    );
    observador.observe(yo);

    const buscar = (e) => {
      const salto = TECLAS_PC[e.key?.toLowerCase()];
      return salto === undefined ? null : { midi: desdePc + salto, indice: -1, negra: false };
    };
    const bajar = (e) => {
      if (enPantalla.at(-1) !== yo || e.ctrlKey || e.metaKey || e.altKey || escribiendo(e)) return;
      const t = buscar(e);
      if (!t) return;
      e.preventDefault(); // Firefox puede tener prendido «buscar al escribir»
      if (!e.repeat) pulsarRef.current(t);
    };
    const subir = (e) => {
      const t = buscar(e);
      if (t) soltarRef.current(t);
    };
    // Si se cambia de ventana con una tecla apretada, el navegador no avisa que se soltó.
    const soltarTodas = () => setPulsadas(new Set());
    window.addEventListener('keydown', bajar);
    window.addEventListener('keyup', subir);
    window.addEventListener('blur', soltarTodas);
    return () => {
      observador.disconnect();
      quitar();
      window.removeEventListener('keydown', bajar);
      window.removeEventListener('keyup', subir);
      window.removeEventListener('blur', soltarTodas);
    };
  }, [teclasPc, desdePc]);

  // Lo que va escrito en una tecla que se puede tocar con la compu.
  const rotulo = (midi) => {
    const letra = teclasPc && rotulos !== 'lisas' && letraDe(midi - desdePc);
    if (!letra) return null;
    return (
      <span className="tecla-rotulo" aria-hidden="true">
        {letra}
        {rotulos === 'notas' && <span>{nombreNota(midi).split(' ')[0]}</span>}
      </span>
    );
  };

  const eventos = (tecla) => ({
    onPointerDown: (e) => {
      // Sin esto, en pantallas táctiles el dedo queda «agarrado» a la primera tecla y no se puede deslizar.
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
      abajo.current = true;
      pulsar(tecla);
    },
    onPointerEnter: () => abajo.current && pulsar(tecla),
    onPointerUp: () => soltar(tecla),
    onPointerLeave: () => soltar(tecla),
    // Enter o espacio con el teclado (el clic del mouse ya sonó en pointerdown).
    onClick: (e) => {
      if (e.detail === 0) {
        pulsar(tecla);
        setTimeout(() => soltar(tecla), 160);
      }
    },
  });

  return (
    <div
      ref={caja}
      className={`teclado teclado--${variante} ${className}`}
      role="group"
      aria-label={etiqueta}
      style={{ '--blancas': cantidad }}
    >
      {blancas.map((b) => {
        const texto = etiquetas[b.indice];
        const clases = ['tecla', 'tecla--blanca'];
        if (pulsadas.has(b.midi)) clases.push('tecla--pulsada');
        if (activa === b.indice) clases.push('tecla--activa');
        if (texto) clases.push('tecla--con-etiqueta');
        return (
          <button
            key={b.midi}
            type="button"
            tabIndex={conTab(texto) ? 0 : -1}
            className={clases.join(' ')}
            aria-label={texto || nombreNota(b.midi)}
            aria-pressed={activa === undefined ? undefined : activa === b.indice}
            {...eventos({ ...b, negra: false })}
          >
            {texto && <span className="tecla-etiqueta">{texto}</span>}
            {rotulo(b.midi)}
          </button>
        );
      })}
      {negras.map((n) => (
        <button
          key={n.midi}
          type="button"
          tabIndex={-1}
          className={`tecla tecla--negra${pulsadas.has(n.midi) ? ' tecla--pulsada' : ''}`}
          style={{ left: `${(n.posicion / cantidad) * 100}%` }}
          aria-label={nombreNota(n.midi)}
          {...eventos({ ...n, indice: -1, negra: true })}
        >
          {rotulo(n.midi)}
        </button>
      ))}
    </div>
  );
}
