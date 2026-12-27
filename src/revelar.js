import { useLayoutEffect } from 'react';

// Animaciones al recorrer la web: cada bloque aparece cuando llega a la pantalla, una sola vez.
// Los textos, tarjetas y fechas suben un poco y aparecen; las fotos se descubren de abajo hacia arriba,
// como un telón que sube. Los que entran juntos (los videos de una fila, el encabezado de una página)
// van uno detrás del otro. Los estilos están en styles.css, en «Aparecer al llegar».
// La portada y las cifras de Glosa Piano tienen su propia animación y no entran acá.

// Primero los bloques enteros (una tarjeta, el formulario) y después las piezas sueltas:
// lo que está adentro de un bloque ya marcado no se anima aparte.
const TEXTOS = [
  '.premio',
  '.piano-lugar',
  '.piano-pc--inicio',
  '.aviso-clases-dentro',
  '.formulario',
  '.contacto-redes',
  '.cita-jurado',
  '.cita',
  '.bloque-filas',
  '.frentes > *',
  '.modalidades > li',
  '.programa > .concierto',
  '.videos-cortos > *',
  '.videos > *',
  '.filas > .fila',
  '.encabezado-texto > :not(.cifras)',
  '.titulo',
  '.texto-largo > :not(.titulo)',
  '.bio-texto > :not(.titulo)',
  '.bio-breve-texto > :not(.titulo)',
  '.glosa-cabeza > :not(.titulo)',
  '.glosa-columna > :not(.titulo)',
  '.glosa-lado > .video',
  '.programa-anio',
  '.programa-vacio',
  '.botones',
  '.centrado',
  '.credito',
];

const FOTOS = ['.banda-foto', '.foto-vertical', '.bio-breve-foto', '.bio-foto', '.galeria > li'];

const ESCALON = 70; // ms entre bloques que entran juntos
const TOPE = 6; // después del sexto, todos con la misma demora

export function useRevelar(clave) {
  useLayoutEffect(() => {
    const main = document.querySelector('main');
    if (!main || !('IntersectionObserver' in window)) return;

    const marcar = (selectores, tipo) =>
      selectores.forEach((s) =>
        main.querySelectorAll(s).forEach((el) => {
          // Uno solo por rama: si el de afuera ya aparece, el de adentro no se anima aparte.
          if (el.closest('.portada') || el.closest('[data-revelar]') || el.querySelector('[data-revelar]')) return;
          el.dataset.revelar = tipo;
        }),
      );
    marcar(FOTOS, 'foto');
    marcar(TEXTOS, 'texto');

    const marcados = [...main.querySelectorAll('[data-revelar]')];

    const observador = new IntersectionObserver(
      (entradas) => {
        const llegan = entradas
          .filter((e) => e.isIntersecting)
          .map((e) => e.target)
          .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
        llegan.forEach((el, i) => {
          el.style.setProperty('--retraso', `${Math.min(i, TOPE) * ESCALON}ms`);
          el.dataset.revelado = '';
          observador.unobserve(el);
        });
      },
      // Aparece cuando el borde de arriba ya subió un poco desde abajo de la pantalla.
      { rootMargin: '0px 0px -8% 0px' },
    );
    marcados.forEach((el) => observador.observe(el));

    return () => {
      observador.disconnect();
      marcados.forEach((el) => {
        delete el.dataset.revelar;
        delete el.dataset.revelado;
        el.style.removeProperty('--retraso');
      });
    };
  }, [clave]);
}
