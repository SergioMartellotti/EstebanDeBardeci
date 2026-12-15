import { createContext, useContext, useEffect, useState } from 'react';
import { aplicarFavicon } from './piano/favicon';

// La botonera de opciones: el cliente prueba portadas, colores, letras y vistas, y la elección queda
// guardada en su navegador. Todos entran con `inicial` y desde ahí pueden probar; «Lo inicial» vuelve acá.
// Para dejar un diseño fijo sin botonera: MOSTRAR_OPCIONES = false (se oculta el botón y todos ven `inicial`).
// Cada grupo se aplica como un atributo en <html> (data-paleta, data-titulos, data-agenda…) y el CSS hace el resto.
export const MOSTRAR_OPCIONES = true;

// El diseño de entrada (diciembre de 2026).
export const inicial = {
  portada: 'retrato',
  paleta: 'esteros',
  titulos: 'playfair',
  texto: 'jost',
  agenda: 'lista',
  videos: 'dos',
  fotos: 'color',
  menu: 'centrado',
  // Laboratorio de piano: de acá eligió el ícono de teclas y el menú con notas.
  favicon: 'teclas',
  cabecera: 'lisa',
  octava: 'sin',
  tarjetas: 'lisas',
  pie: 'sin',
  notas: 'escala',
};

// tipo: 'colores' muestra dos círculos por opción; 'letras' muestra «Aa» en esa letra; el resto, botones.
// ver: la página donde se nota el cambio, para el enlace «Ver» del panel.
// piano: true marca los grupos del laboratorio de piano (experimentales; «Al azar» no los toca).
export const grupos = [
  {
    id: 'portada',
    nombre: 'Portada',
    ver: '',
    opciones: [
      { id: 'cartel', nombre: 'Cartel', nota: 'Retrato y afiche, como Lang Lang' },
      { id: 'tarjeta', nombre: 'Tarjeta', nota: 'Foto entera y tarjeta blanca, como Igor Levit' },
      { id: 'retrato', nombre: 'Retrato', nota: 'Foto entera y el nombre encima, como Mitsuko Uchida' },
    ],
  },
  {
    id: 'paleta',
    nombre: 'Colores',
    tipo: 'colores',
    opciones: [
      { id: 'lapacho', nombre: 'Lapacho', nota: 'Azul noche y el rosa de los lapachos', muestras: ['#1d2145', '#e9a7b6'] },
      { id: 'teatro', nombre: 'Teatro', nota: 'Bordó y dorado, como el telón y los palcos', muestras: ['#45141e', '#e2c27e'] },
      { id: 'rio', nombre: 'Río', nota: 'Azul petróleo y arena, por el Paraná', muestras: ['#0f3440', '#e8c99d'] },
      { id: 'esteros', nombre: 'Esteros', nota: 'Verde monte y verde agua, por el Iberá', muestras: ['#173328', '#a9d6bb'] },
      { id: 'ciruela', nombre: 'Ciruela', nota: 'Berenjena y lila', muestras: ['#33203d', '#d6b8e6'] },
      { id: 'grafito', nombre: 'Grafito', nota: 'Casi negro y celeste, la más sobria', muestras: ['#1b1c1e', '#bcd0e2'] },
    ],
  },
  {
    id: 'titulos',
    nombre: 'Letra de los títulos',
    tipo: 'letras',
    opciones: [
      { id: 'cartel', nombre: 'Instrument', nota: 'Instrument Serif: angosta, de afiche', fuente: "'Instrument Serif'" },
      { id: 'clasica', nombre: 'Cormorant', nota: 'Cormorant Garamond: clásica, de libro', fuente: "'Cormorant Garamond Variable'", peso: 500 },
      { id: 'bodoni', nombre: 'Bodoni', nota: 'Bodoni Moda: la de las partituras y los sellos discográficos', fuente: "'Bodoni Moda Variable'" },
      { id: 'playfair', nombre: 'Playfair', nota: 'Playfair Display: elegante, de revista', fuente: "'Playfair Display Variable'" },
      { id: 'moderna', nombre: 'Inter Tight', nota: 'Sin serifa, moderna y despojada', fuente: "'Inter Tight Variable'" },
    ],
  },
  {
    id: 'texto',
    nombre: 'Letra del texto',
    tipo: 'letras',
    ver: 'biografia',
    opciones: [
      { id: 'hanken', nombre: 'Hanken', nota: 'Hanken Grotesk: moderna y clara', fuente: "'Hanken Grotesk Variable'" },
      { id: 'jost', nombre: 'Jost', nota: 'Jost: geométrica, de los años veinte', fuente: "'Jost Variable'" },
      { id: 'serif', nombre: 'Source Serif', nota: 'Source Serif: con serifa, de lectura, como un libro', fuente: "'Source Serif 4 Variable'" },
    ],
  },
  {
    id: 'agenda',
    nombre: 'Agenda',
    ver: 'agenda',
    opciones: [
      { id: 'calendario', nombre: 'Calendario', nota: 'El día grande a la izquierda y todo el detalle' },
      { id: 'tarjetas', nombre: 'Tarjetas', nota: 'Dos tarjetas blancas por fila' },
      { id: 'lista', nombre: 'Lista', nota: 'Un renglón por fecha: título, elenco y lugar' },
    ],
  },
  {
    id: 'videos',
    nombre: 'Videos',
    ver: 'piano',
    opciones: [
      { id: 'dos', nombre: 'De a dos', nota: 'Los cortos en una fila y dos videos por fila, bien grandes' },
      { id: 'uno', nombre: 'Uno por fila', nota: 'Casi a pantalla completa, como Lang Lang' },
      { id: 'teclado', nombre: 'Teclado', nota: 'Experimental: un video a la vez; cada tecla del piano es un video' },
    ],
  },
  {
    id: 'fotos',
    nombre: 'Fotos',
    opciones: [
      { id: 'color', nombre: 'Color', nota: 'Las fotos como son' },
      { id: 'bn', nombre: 'Blanco y negro', nota: 'Todas en blanco y negro, como Uchida y Pires' },
    ],
  },
  {
    id: 'menu',
    nombre: 'Menú',
    opciones: [
      { id: 'centrado', nombre: 'Centrado', nota: 'El nombre arriba y las secciones debajo, centradas' },
      { id: 'lados', nombre: 'A los lados', nota: 'El nombre a la izquierda y las secciones a la derecha (en pantallas anchas)' },
    ],
  },
  {
    id: 'favicon',
    nombre: 'Ícono de la pestaña',
    piano: true,
    opciones: [
      { id: 'iniciales', nombre: 'Iniciales', nota: 'EdB, con los colores de la paleta' },
      { id: 'teclas', nombre: 'Teclas', nota: 'Tres blancas y dos negras, con los colores de la paleta' },
    ],
  },
  {
    id: 'cabecera',
    nombre: 'Borde del menú',
    piano: true,
    ver: 'biografia',
    opciones: [
      { id: 'lisa', nombre: 'Liso', nota: 'Sin adorno' },
      { id: 'teclado', nombre: 'Teclado', nota: 'Una tira de teclas debajo del menú, al bajar por la página' },
      { id: 'progreso', nombre: 'Progreso', nota: 'La tira de teclas se va iluminando a medida que se baja' },
    ],
  },
  {
    id: 'octava',
    nombre: 'Tecladito en el menú',
    piano: true,
    opciones: [
      { id: 'sin', nombre: 'Sin', nota: 'Como está' },
      { id: 'octava', nombre: 'Una octava', nota: 'A la izquierda del menú; suena al tocar y al deslizar. En el celular, dentro del menú' },
    ],
  },
  {
    id: 'tarjetas',
    nombre: 'Tarjetas del inicio',
    piano: true,
    ver: '',
    opciones: [
      { id: 'lisas', nombre: 'Lisas', nota: 'Solo la foto' },
      { id: 'teclas', nombre: 'Con teclas', nota: 'Una tira de teclas arriba; al pasar el mouse suena un arpegio de luz' },
    ],
  },
  {
    id: 'pie',
    nombre: 'Pie de página',
    piano: true,
    opciones: [
      { id: 'sin', nombre: 'Sin teclado', nota: 'Como está' },
      { id: 'teclado', nombre: 'Teclado que suena', nota: 'Un teclado de lado a lado que se puede tocar' },
    ],
  },
  {
    id: 'notas',
    nombre: 'Menú con notas',
    piano: true,
    opciones: [
      { id: 'sin', nombre: 'Sin sonido', nota: 'Como está' },
      { id: 'escala', nombre: 'Escala', nota: 'Cada sección es una nota: Biografía es do, Piano re… y Contacto, el do de arriba' },
    ],
  },
];

// Para que cualquier parte del sitio lea la elección (por ejemplo, el pie o los videos).
export const OpcionesContexto = createContext({ opciones: inicial, elegir: () => {} });
export const useEleccion = () => useContext(OpcionesContexto);

// Al cambiar `inicial`, cambiar también el número: así lo que cada uno guardó antes se descarta
// y todos vuelven a entrar con el diseño nuevo.
const CLAVE = 'edb-opciones-2';

// Solo acepta valores que existan: si una opción guardada se quitó, vuelve a la inicial.
function validas(o) {
  return Object.fromEntries(
    grupos.map((g) => [g.id, g.opciones.some((x) => x.id === o[g.id]) ? o[g.id] : inicial[g.id]]),
  );
}

function leerGuardadas() {
  try {
    localStorage.removeItem('edb-opciones'); // la elección guardada con el diseño de entrada anterior
    return validas(JSON.parse(localStorage.getItem(CLAVE) || '{}'));
  } catch {
    return { ...inicial };
  }
}

const alAzar = (lista) => lista[Math.floor(Math.random() * lista.length)].id;

export function useOpciones() {
  const [opciones, setOpciones] = useState(() => (MOSTRAR_OPCIONES ? leerGuardadas() : inicial));

  useEffect(() => {
    const raiz = document.documentElement;
    grupos.forEach((g) => {
      raiz.dataset[g.id] = opciones[g.id];
    });
    aplicarFavicon(opciones.favicon);
    if (MOSTRAR_OPCIONES) localStorage.setItem(CLAVE, JSON.stringify(opciones));
  }, [opciones]);

  const elegir = (grupo, valor) => setOpciones((o) => ({ ...o, [grupo]: valor }));
  const reiniciar = () => setOpciones({ ...inicial });
  const sorpresa = () =>
    setOpciones((o) => Object.fromEntries(grupos.map((g) => [g.id, g.piano ? o[g.id] : alAzar(g.opciones)])));

  return { opciones, elegir, reiniciar, sorpresa };
}
