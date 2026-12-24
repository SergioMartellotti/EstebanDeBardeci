import { useLayoutEffect, useRef } from 'react';
import { useEleccion } from '../opciones';

// Las cifras del canal (suscriptores, reproducciones…). Cuando aparecen en pantalla, cada número sube
// un poco y cuenta desde cero hasta su valor, uno detrás del otro. Una sola vez por visita a la página.
// Los años (2012) no cuentan: no son una cantidad, solo aparecen.
// Con «reducir movimiento» en el sistema, o con las animaciones suaves de la botonera, no cuentan: solo aparecen.

const DURACION = 1600; // ms que tarda cada número en llegar
const ESCALON = 90; // ms entre un número y el siguiente

// La misma curva que --salida en styles.css (cubic-bezier(0.22, 1, 0.36, 1)): arranca rápido y frena suave.
const salida = (t) => 1 - (1 - t) ** 5;

// «96,8 mil» → antes '', valor 96.8, 1 decimal, después ' mil'. «+1000» → antes '+', valor 1000.
function partir(texto) {
  const m = texto.match(/^(\D*)(\d+(?:,\d+)?)(.*)$/);
  if (!m) return null;
  const [, antes, numero, despues] = m;
  const decimales = numero.includes(',') ? numero.split(',')[1].length : 0;
  const valor = Number(numero.replace(',', '.'));
  const esAnio = !antes && !despues.trim() && decimales === 0 && valor >= 1900 && valor <= 2100;
  return esAnio ? null : { antes, despues, decimales, valor };
}

const escribir = (p, v) => `${p.antes}${v.toFixed(p.decimales).replace('.', ',')}${p.despues}`;

export default function Cifras({ lista, className = '' }) {
  const { opciones } = useEleccion();
  const { movimiento } = opciones;
  const ref = useRef(null);

  // Antes de pintar, para que no se vea el número final y después el cero.
  useLayoutEffect(() => {
    const ul = ref.current;
    if (!('IntersectionObserver' in window)) return;
    const quieto = movimiento !== 'telon' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const numeros = [...ul.querySelectorAll('.cifra-cuenta')];
    const partes = numeros.map((n) => (quieto ? null : partir(n.dataset.final)));
    let cuadro;

    numeros.forEach((n, i) => {
      if (partes[i]) n.textContent = escribir(partes[i], 0);
    });
    ul.classList.add('cifras--esperando');

    const contar = (inicio) => (ahora) => {
      let sigue = false;
      numeros.forEach((n, i) => {
        const p = partes[i];
        if (!p) return;
        const t = Math.min(1, Math.max(0, (ahora - inicio - i * ESCALON) / DURACION));
        n.textContent = t === 1 ? n.dataset.final : escribir(p, p.valor * salida(t));
        if (t < 1) sigue = true;
      });
      if (sigue) cuadro = requestAnimationFrame(contar(inicio));
    };

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        observador.disconnect();
        ul.classList.replace('cifras--esperando', 'cifras--contando');
        cuadro = requestAnimationFrame((ahora) => contar(ahora)(ahora));
      },
      { threshold: 0.6 },
    );
    observador.observe(ul);

    return () => {
      observador.disconnect();
      cancelAnimationFrame(cuadro);
      ul.classList.remove('cifras--esperando', 'cifras--contando');
      numeros.forEach((n) => {
        n.textContent = n.dataset.final;
      });
    };
  }, [lista, movimiento]);

  return (
    <ul ref={ref} className={`cifras ${className}`.trim()}>
      {lista.map((c, i) => (
        <li key={c.texto}>
          {/* El número final, invisible: le da el ancho a la cifra (así no baila al contar)
              y es lo que leen los lectores de pantalla. Encima va el que cuenta. */}
          <span className="cifra-numero">
            <span className="cifra-final">{c.numero}</span>
            <span className="cifra-cuenta" aria-hidden="true" data-final={c.numero} style={{ '--i': i }}>
              {c.numero}
            </span>
          </span>
          <span className="cifra-texto">{c.texto}</span>
        </li>
      ))}
    </ul>
  );
}
