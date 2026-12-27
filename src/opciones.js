import { createContext, useContext, useEffect, useState } from 'react';
import { aplicarFavicon } from './piano/favicon';

// La botonera de opciones: el cliente prueba portadas, colores, letras y vistas, y la elección queda
// guardada en su navegador. Todos entran con `inicial` y desde ahí pueden probar; «Lo inicial» vuelve acá.
// Para dejar un diseño fijo sin botonera: MOSTRAR_OPCIONES = false (se oculta el botón y todos ven `inicial`).
// Cada grupo se aplica como un atributo en <html> (data-paleta, data-titulos, data-agenda…) y el CSS hace el resto.
export const MOSTRAR_OPCIONES = true;

// El diseño de entrada (diciembre de 2026).
export const inicial = {
  paleta: 'esteros',
  fondo: 'blanco',
  titulos: 'schibsted',
  tamano: 'medianos',
  texto: 'schibsted',
  portada: 'retrato',
  menu: 'centrado',
  barra: 'color',
  encabezado: 'color',
  agenda: 'detalle',
  videos: 'dos',
  fotos: 'color',
  bordes: 'rectos',
  botones: 'rectos',
  aire: 'amplio',
  movimiento: 'telon',
  // Piano: el de una octava va en el inicio (solo en compu); del laboratorio quedaron el ícono y el menú con notas.
  piano: 'inicio',
  rotulos: 'letras',
  pie: 'sin',
  octava: 'sin',
  notas: 'escala',
  cabecera: 'lisa',
  tarjetas: 'lisas',
  favicon: 'teclas',
};

// Las pestañas del panel. «Estilos» son las combinaciones armadas de más abajo.
export const pestanas = [
  { id: 'estilos', nombre: 'Estilos' },
  { id: 'color', nombre: 'Color y letra' },
  { id: 'inicio', nombre: 'Inicio y menú' },
  { id: 'paginas', nombre: 'Páginas' },
  { id: 'piano', nombre: 'Piano' },
];

// tipo: cómo se muestra cada opción en el panel.
//   'colores' los dos colores de la paleta · 'letras' una palabra en esa letra · 'fotos' el retrato con ese efecto
//   'dibujo' un esquema de cómo queda (están en componentes/VistaOpcion.jsx) · sin tipo, botones con texto.
// ver: la página donde se nota el cambio, para el enlace «Ver» del panel. Si está más abajo en esa página,
//   donde: el selector hasta el que baja.
// fijo: true marca lo que «Al azar» no toca.
// soloCompu: true, lo que en el celular no cambia nada: ahí el panel lo aclara en vez de mostrar «Ver».

// El piano puede estar en el inicio o en la página Piano.
const paginaDelPiano = (opciones) => (opciones.piano === 'pagina' ? 'piano' : '');

export const grupos = [
  // --- Color y letra ---
  {
    id: 'paleta',
    pestana: 'color',
    nombre: 'Colores',
    tipo: 'colores',
    opciones: [
      { id: 'lapacho', nombre: 'Lapacho', nota: 'Azul noche y el rosa de los lapachos', muestras: ['#1d2145', '#e9a7b6'] },
      { id: 'teatro', nombre: 'Teatro', nota: 'Bordó y dorado, como el telón y los palcos', muestras: ['#45141e', '#e2c27e'] },
      { id: 'rio', nombre: 'Río', nota: 'Azul petróleo y arena, por el Paraná', muestras: ['#0f3440', '#e8c99d'] },
      { id: 'esteros', nombre: 'Esteros', nota: 'Verde monte y verde agua, por el Iberá', muestras: ['#173328', '#a9d6bb'] },
      { id: 'ciruela', nombre: 'Ciruela', nota: 'Berenjena y lila', muestras: ['#33203d', '#d6b8e6'] },
      { id: 'grafito', nombre: 'Grafito', nota: 'Casi negro y celeste, la más sobria', muestras: ['#1b1c1e', '#bcd0e2'] },
      { id: 'marfil', nombre: 'Marfil', nota: 'Negro de piano lustrado y marfil, como las teclas', muestras: ['#121212', '#e9dcc0'] },
      { id: 'caoba', nombre: 'Caoba', nota: 'Madera oscura y miel, como un violín', muestras: ['#3b1d14', '#e8b48a'] },
      { id: 'cielo', nombre: 'Cielo', nota: 'Azul profundo y celeste', muestras: ['#123a6b', '#b7dcf5'] },
      { id: 'carnaval', nombre: 'Carnaval', nota: 'Magenta oscuro y amarillo, por el carnaval de Corrientes', muestras: ['#46103a', '#f4cb66'] },
    ],
  },
  {
    id: 'fondo',
    pestana: 'color',
    nombre: 'Fondo de las páginas',
    tipo: 'dibujo',
    ver: 'biografia',
    opciones: [
      { id: 'blanco', nombre: 'Blanco', nota: 'Limpio, con franjas gris claro' },
      { id: 'crema', nombre: 'Crema', nota: 'Papel de partitura, más cálido' },
      { id: 'noche', nombre: 'Noche', nota: 'Todo oscuro, como la sala antes del concierto' },
    ],
  },
  {
    id: 'titulos',
    pestana: 'color',
    nombre: 'Letra de los títulos',
    tipo: 'letras',
    opciones: [
      { id: 'schibsted', nombre: 'Schibsted', nota: 'Schibsted Grotesk: la del rediseño, sin serifa, firme y clara', fuente: "'Schibsted Grotesk Variable'" },
      { id: 'cartel', nombre: 'Instrument', nota: 'Instrument Serif: angosta, de afiche', fuente: "'Instrument Serif'" },
      { id: 'clasica', nombre: 'Cormorant', nota: 'Cormorant Garamond: clásica, de libro', fuente: "'Cormorant Garamond Variable'", peso: 500 },
      { id: 'bodoni', nombre: 'Bodoni', nota: 'Bodoni Moda: la de las partituras y los sellos discográficos', fuente: "'Bodoni Moda Variable'" },
      { id: 'playfair', nombre: 'Playfair', nota: 'Playfair Display: elegante, de revista', fuente: "'Playfair Display Variable'" },
      { id: 'caslon', nombre: 'Caslon', nota: 'Libre Caslon Display: fina, de programa de ópera', fuente: "'Libre Caslon Display'" },
      { id: 'marcellus', nombre: 'Marcellus', nota: 'Marcellus: romana, como tallada en la fachada de un teatro', fuente: "'Marcellus'" },
      { id: 'gloock', nombre: 'Gloock', nota: 'Gloock: gruesa y con contraste, de tapa de disco', fuente: "'Gloock'" },
      { id: 'moderna', nombre: 'Inter Tight', nota: 'Inter Tight: sin serifa, moderna y despojada', fuente: "'Inter Tight Variable'" },
      { id: 'antonio', nombre: 'Antonio', nota: 'Antonio: alta y angosta, de cartel de festival', fuente: "'Antonio Variable'", peso: 500 },
    ],
  },
  {
    id: 'tamano',
    pestana: 'color',
    nombre: 'Tamaño de los títulos',
    fijo: true,
    opciones: [
      { id: 'chicos', nombre: 'Chicos', nota: 'Más discretos: manda la foto' },
      { id: 'medianos', nombre: 'Medianos', nota: 'Como están' },
      { id: 'grandes', nombre: 'Grandes', nota: 'Más de afiche' },
    ],
  },
  {
    id: 'texto',
    pestana: 'color',
    nombre: 'Letra del texto',
    tipo: 'letras',
    ver: 'biografia',
    opciones: [
      { id: 'schibsted', nombre: 'Schibsted', nota: 'Schibsted Grotesk: la del rediseño, la misma de los títulos', fuente: "'Schibsted Grotesk Variable'" },
      { id: 'hanken', nombre: 'Hanken', nota: 'Hanken Grotesk: moderna y clara', fuente: "'Hanken Grotesk Variable'" },
      { id: 'jost', nombre: 'Jost', nota: 'Jost: geométrica, de los años veinte', fuente: "'Jost Variable'" },
      { id: 'nunito', nombre: 'Nunito Sans', nota: 'Nunito Sans: redondeada y amable', fuente: "'Nunito Sans Variable'" },
      { id: 'franklin', nombre: 'Franklin', nota: 'Libre Franklin: la de los diarios', fuente: "'Libre Franklin Variable'" },
      { id: 'serif', nombre: 'Source Serif', nota: 'Source Serif: con serifa, de lectura, como un libro', fuente: "'Source Serif 4 Variable'" },
      { id: 'garamond', nombre: 'Garamond', nota: 'EB Garamond: con serifa, de libro antiguo', fuente: "'EB Garamond Variable'" },
    ],
  },
  // --- Inicio y menú ---
  {
    id: 'portada',
    pestana: 'inicio',
    nombre: 'Portada',
    tipo: 'dibujo',
    ver: '',
    opciones: [
      { id: 'retrato', nombre: 'Retrato', nota: 'Foto entera y el nombre encima, como Mitsuko Uchida' },
      { id: 'cartel', nombre: 'Cartel', nota: 'Retrato y afiche, como Lang Lang' },
      { id: 'tarjeta', nombre: 'Tarjeta', nota: 'Foto entera y tarjeta blanca, como Igor Levit' },
      { id: 'marco', nombre: 'Enmarcada', nota: 'El nombre grande sobre el fondo y el retrato en un marco' },
      { id: 'escenario', nombre: 'Escenario', nota: 'El Teatro Vera visto desde el atril del piano' },
    ],
  },
  {
    id: 'menu',
    pestana: 'inicio',
    nombre: 'Menú',
    tipo: 'dibujo',
    soloCompu: true,
    opciones: [
      { id: 'centrado', nombre: 'Centrado', nota: 'El nombre arriba y las secciones debajo, centradas' },
      { id: 'lados', nombre: 'A los lados', nota: 'El nombre a la izquierda y las secciones a la derecha (en pantallas anchas)' },
    ],
  },
  {
    id: 'barra',
    pestana: 'inicio',
    nombre: 'Fondo del menú',
    tipo: 'dibujo',
    ver: 'biografia',
    opciones: [
      { id: 'color', nombre: 'Color', nota: 'El color oscuro de la paleta' },
      { id: 'claro', nombre: 'Claro', nota: 'Del color de la página, con una línea fina abajo' },
      { id: 'vidrio', nombre: 'Vidrio', nota: 'Deja pasar, borroso, lo que hay detrás al bajar' },
    ],
  },
  // --- Páginas ---
  {
    id: 'encabezado',
    pestana: 'paginas',
    nombre: 'Comienzo de cada página',
    tipo: 'dibujo',
    ver: 'direccion',
    opciones: [
      { id: 'color', nombre: 'Franja', nota: 'Franja de color y título centrado' },
      { id: 'foto', nombre: 'Con foto', nota: 'Una foto de cada tema detrás del título' },
      { id: 'claro', nombre: 'Claro', nota: 'Sin franja, con el título a la izquierda' },
    ],
  },
  {
    id: 'agenda',
    pestana: 'paginas',
    nombre: 'Agenda',
    tipo: 'dibujo',
    ver: 'agenda',
    donde: '.programa-anio',
    opciones: [
      { id: 'detalle', nombre: 'Detalle', nota: 'Como en el rediseño: el día y el mes en un renglón, todo el detalle y la nota resaltada' },
      { id: 'lista', nombre: 'Lista', nota: 'Un renglón por fecha: título, elenco y lugar' },
      { id: 'calendario', nombre: 'Calendario', nota: 'El día grande a la izquierda y todo el detalle' },
      { id: 'tarjetas', nombre: 'Tarjetas', nota: 'Dos tarjetas por fila' },
      { id: 'cartelera', nombre: 'Cartelera', nota: 'Franjas de color con el día bien grande' },
      { id: 'linea', nombre: 'Línea', nota: 'Una línea de tiempo con un punto por concierto' },
    ],
  },
  {
    id: 'videos',
    pestana: 'paginas',
    nombre: 'Videos',
    tipo: 'dibujo',
    ver: 'piano',
    donde: '.videos-bloque',
    opciones: [
      { id: 'dos', nombre: 'De a dos', nota: 'Los cortos en una fila y dos videos por fila, bien grandes' },
      { id: 'uno', nombre: 'Uno por fila', nota: 'Casi a pantalla completa, como Lang Lang' },
      { id: 'destacado', nombre: 'Destacado', nota: 'El primero grande y los demás en una fila debajo' },
      { id: 'cinta', nombre: 'Cinta', nota: 'En una sola fila que se desliza hacia el costado' },
      { id: 'teclado', nombre: 'Teclado', nota: 'Un video a la vez; cada tecla del piano es un video' },
    ],
  },
  {
    id: 'fotos',
    pestana: 'paginas',
    nombre: 'Fotos',
    tipo: 'fotos',
    ver: 'composicion',
    donde: '.galeria',
    opciones: [
      { id: 'color', nombre: 'Color', nota: 'Las fotos como son' },
      { id: 'bn', nombre: 'Blanco y negro', nota: 'Todas en blanco y negro, como Uchida y Pires' },
      { id: 'calidas', nombre: 'Cálidas', nota: 'Un poco sepia: disimula que son de cámaras distintas' },
      { id: 'duotono', nombre: 'De la paleta', nota: 'Teñidas con los colores elegidos, como un afiche a dos tintas' },
    ],
  },
  {
    id: 'bordes',
    pestana: 'paginas',
    nombre: 'Forma de las fotos',
    tipo: 'dibujo',
    ver: '',
    donde: '.frentes',
    opciones: [
      { id: 'rectos', nombre: 'Rectas', nota: 'Esquinas rectas' },
      { id: 'suaves', nombre: 'Suaves', nota: 'Esquinas redondeadas' },
      { id: 'arco', nombre: 'Arco', nota: 'Las verticales terminan en arco, como la boca de un escenario' },
      { id: 'marco', nombre: 'Con marco', nota: 'Una línea fina alrededor, separada de la foto' },
    ],
  },
  {
    id: 'botones',
    pestana: 'paginas',
    nombre: 'Botones',
    tipo: 'dibujo',
    ver: 'clases',
    opciones: [
      { id: 'rectos', nombre: 'Rectos', nota: 'Borde fino y esquinas rectas' },
      { id: 'redondos', nombre: 'Redondos', nota: 'Borde fino y puntas redondas' },
      { id: 'llenos', nombre: 'Llenos', nota: 'Rellenos de color, se ven más' },
      { id: 'linea', nombre: 'Subrayados', nota: 'Solo el texto con una línea debajo' },
    ],
  },
  {
    id: 'aire',
    pestana: 'paginas',
    nombre: 'Espacio entre secciones',
    fijo: true,
    opciones: [
      { id: 'amplio', nombre: 'Amplio', nota: 'Como está' },
      { id: 'justo', nombre: 'Justo', nota: 'Páginas más cortas' },
    ],
  },
  {
    id: 'movimiento',
    pestana: 'paginas',
    nombre: 'Animaciones',
    fijo: true,
    ver: '',
    opciones: [
      { id: 'telon', nombre: 'Telón', nota: 'Los textos suben y las fotos se descubren como un telón' },
      { id: 'suave', nombre: 'Suaves', nota: 'Todo aparece de a poco, sin moverse' },
      { id: 'sin', nombre: 'Sin', nota: 'Todo quieto' },
    ],
  },
  // --- Piano ---
  {
    id: 'piano',
    pestana: 'piano',
    nombre: 'Piano para tocar (solo en compu)',
    tipo: 'dibujo',
    fijo: true,
    soloCompu: true,
    ver: paginaDelPiano,
    donde: '.banda-foto--teatro',
    opciones: [
      { id: 'inicio', nombre: 'En el inicio', nota: 'Debajo de la foto del Teatro Vera. Se toca con las letras del teclado' },
      { id: 'pagina', nombre: 'En Piano', nota: 'Al comienzo de la página Piano' },
      { id: 'ambos', nombre: 'En los dos', nota: 'En el inicio y en la página Piano' },
      { id: 'sin', nombre: 'Sin piano', nota: 'No aparece' },
    ],
  },
  {
    id: 'rotulos',
    pestana: 'piano',
    nombre: 'Escrito en las teclas',
    fijo: true,
    soloCompu: true,
    ver: paginaDelPiano,
    donde: '.banda-foto--teatro',
    opciones: [
      { id: 'letras', nombre: 'Letras', nota: 'La letra de la compu que toca cada tecla' },
      { id: 'notas', nombre: 'Letras y notas', nota: 'La letra y, debajo, el nombre de la nota' },
      { id: 'lisas', nombre: 'Nada', nota: 'Teclas lisas, como un piano de verdad' },
    ],
  },
  {
    id: 'pie',
    pestana: 'piano',
    nombre: 'Al pie de cada página',
    tipo: 'dibujo',
    fijo: true,
    ver: 'contacto',
    donde: '.pie',
    opciones: [
      { id: 'sin', nombre: 'Sin teclado', nota: 'Como está' },
      { id: 'teclado', nombre: 'De lado a lado', nota: 'Un teclado largo. Las letras de la compu tocan la octava marcada' },
      { id: 'octava', nombre: 'Una octava', nota: 'El piano de una octava en todas las páginas (solo en compu)' },
    ],
  },
  {
    id: 'octava',
    pestana: 'piano',
    nombre: 'Tecladito en el menú',
    tipo: 'dibujo',
    fijo: true,
    opciones: [
      { id: 'sin', nombre: 'Sin', nota: 'Como está' },
      { id: 'octava', nombre: 'Una octava', nota: 'A la izquierda del menú; suena al tocar y al deslizar. En el celular, dentro del menú' },
    ],
  },
  {
    id: 'cabecera',
    pestana: 'piano',
    nombre: 'Borde del menú',
    tipo: 'dibujo',
    fijo: true,
    ver: 'biografia',
    opciones: [
      { id: 'lisa', nombre: 'Liso', nota: 'Sin adorno' },
      { id: 'teclado', nombre: 'Teclado', nota: 'Una tira de teclas debajo del menú, al bajar por la página' },
      { id: 'progreso', nombre: 'Progreso', nota: 'La tira de teclas se va iluminando a medida que se baja' },
    ],
  },
  {
    id: 'tarjetas',
    pestana: 'piano',
    nombre: 'Tarjetas del inicio',
    tipo: 'dibujo',
    fijo: true,
    ver: '',
    donde: '.frentes',
    opciones: [
      { id: 'lisas', nombre: 'Lisas', nota: 'Solo la foto' },
      { id: 'teclas', nombre: 'Con teclas', nota: 'Una tira de teclas arriba; al pasar el mouse se encienden como un arpegio' },
    ],
  },
  {
    id: 'notas',
    pestana: 'piano',
    nombre: 'Menú con notas',
    fijo: true,
    opciones: [
      { id: 'sin', nombre: 'Sin sonido', nota: 'El menú no suena' },
      { id: 'escala', nombre: 'Escala', nota: 'Cada sección es una nota: Biografía es do, Piano re… y Contacto, el do de arriba' },
    ],
  },
  {
    id: 'favicon',
    pestana: 'piano',
    nombre: 'Ícono de la pestaña',
    fijo: true,
    opciones: [
      { id: 'iniciales', nombre: 'Iniciales', nota: 'EdB, con los colores de la paleta' },
      { id: 'teclas', nombre: 'Teclas', nota: 'Tres blancas y dos negras, con los colores de la paleta' },
    ],
  },
];

// Combinaciones armadas para empezar a probar. Lo que no nombran queda como en `inicial`;
// lo que está marcado como `fijo` (piano, sonido, animaciones) no lo cambian.
export const estilos = [
  { id: 'inicial', nombre: 'El de entrada', nota: 'Verde Esteros y Schibsted', valores: {} },
  {
    id: 'gala',
    nombre: 'Gala',
    nota: 'Bordó y dorado, Bodoni y afiche',
    valores: { paleta: 'teatro', titulos: 'bodoni', texto: 'hanken', portada: 'cartel', agenda: 'calendario', botones: 'llenos' },
  },
  {
    id: 'nocturno',
    nombre: 'Nocturno',
    nota: 'Todo oscuro, marfil y blanco y negro',
    valores: { paleta: 'marfil', fondo: 'noche', titulos: 'clasica', texto: 'jost', portada: 'escenario', fotos: 'bn', encabezado: 'foto', agenda: 'cartelera' },
  },
  {
    id: 'partitura',
    nombre: 'Partitura',
    nota: 'Papel crema, Caslon y retrato enmarcado',
    valores: { paleta: 'caoba', fondo: 'crema', titulos: 'caslon', texto: 'garamond', portada: 'marco', barra: 'claro', encabezado: 'claro', fotos: 'calidas', bordes: 'marco', agenda: 'linea', botones: 'linea' },
  },
  {
    id: 'costanera',
    nombre: 'Costanera',
    nota: 'Río y arena, formas suaves',
    valores: { paleta: 'rio', titulos: 'marcellus', texto: 'nunito', portada: 'tarjeta', barra: 'vidrio', encabezado: 'foto', bordes: 'suaves', botones: 'redondos', agenda: 'tarjetas' },
  },
  {
    id: 'moderno',
    nombre: 'Moderno',
    nota: 'Grafito, sin serifas y mucho blanco',
    valores: { paleta: 'grafito', titulos: 'moderna', texto: 'hanken', portada: 'marco', menu: 'lados', barra: 'claro', encabezado: 'claro', fotos: 'bn', videos: 'uno', botones: 'llenos' },
  },
  {
    id: 'festival',
    nombre: 'Festival',
    nota: 'Magenta, amarillo y letra de cartel',
    valores: { paleta: 'carnaval', titulos: 'antonio', texto: 'franklin', portada: 'cartel', fotos: 'duotono', agenda: 'cartelera', videos: 'destacado', botones: 'llenos' },
  },
  {
    id: 'proscenio',
    nombre: 'Proscenio',
    nota: 'Azul noche, arcos y Gloock',
    valores: { paleta: 'lapacho', fondo: 'crema', titulos: 'gloock', texto: 'serif', bordes: 'arco', botones: 'redondos', agenda: 'calendario', videos: 'cinta' },
  },
];

const cambiables = grupos.filter((g) => !g.fijo).map((g) => g.id);

export const esEstilo = (estilo, opciones) =>
  cambiables.every((id) => opciones[id] === (estilo.valores[id] ?? inicial[id]));

// Para que cualquier parte del sitio lea la elección (por ejemplo, el pie o los videos).
export const OpcionesContexto = createContext({ opciones: inicial, elegir: () => {} });
export const useEleccion = () => useContext(OpcionesContexto);

// Al cambiar `inicial`, cambiar también el número: así lo que cada uno guardó antes se descarta
// y todos vuelven a entrar con el diseño nuevo. (Sumar un grupo no hace falta: entra con su valor inicial.)
const CLAVE = 'edb-opciones-3';

// Solo acepta valores que existan: si una opción guardada se quitó, vuelve a la inicial.
function validas(o) {
  return Object.fromEntries(
    grupos.map((g) => [g.id, g.opciones.some((x) => x.id === o[g.id]) ? o[g.id] : inicial[g.id]]),
  );
}

// «Copiar elección» arma un enlace con lo que cambió (?ver=paleta-teatro.titulos-bodoni): quien lo abre
// entra con ese diseño puesto.
export function enlaceEleccion(opciones) {
  const cambios = grupos.filter((g) => opciones[g.id] !== inicial[g.id]).map((g) => `${g.id}-${opciones[g.id]}`);
  const { origin, pathname } = window.location;
  return `${origin}${pathname}${cambios.length ? `?ver=${cambios.join('.')}` : ''}#/`;
}

function leerDelEnlace() {
  const ver = new URLSearchParams(window.location.search).get('ver');
  return ver && validas(Object.fromEntries(ver.split('.').map((par) => par.split('-'))));
}

function leerGuardadas() {
  try {
    // Las elecciones guardadas con los diseños de entrada anteriores.
    ['edb-opciones', 'edb-opciones-2'].forEach((vieja) => localStorage.removeItem(vieja));
    return validas(JSON.parse(localStorage.getItem(CLAVE) || '{}'));
  } catch {
    return { ...inicial };
  }
}

const alAzar = (lista) => lista[Math.floor(Math.random() * lista.length)].id;

// Cada elección es un atributo data-… en <html>; styles.css hace el resto.
function marcarRaiz(opciones) {
  grupos.forEach((g) => {
    document.documentElement.dataset[g.id] = opciones[g.id];
  });
}

// Se marca antes del primer dibujo: si no, el menú se ve un instante con los colores de otra paleta.
const alEntrar = MOSTRAR_OPCIONES ? leerDelEnlace() || leerGuardadas() : inicial;
marcarRaiz(alEntrar);

export function useOpciones() {
  // `antes` son las elecciones anteriores, para «Deshacer».
  const [{ opciones, antes }, setEstado] = useState({ opciones: alEntrar, antes: [] });

  useEffect(() => {
    marcarRaiz(opciones);
    aplicarFavicon(opciones.favicon);
    if (!MOSTRAR_OPCIONES) return;
    try {
      localStorage.setItem(CLAVE, JSON.stringify(opciones));
    } catch {
      // Sin permiso para guardar (navegación privada): la elección dura lo que dure la visita.
    }
  }, [opciones]);

  // Ya leída, la elección del enlace se saca de la dirección: si no, al recargar pisaría lo que se pruebe después.
  useEffect(() => {
    const direccion = new URL(window.location.href);
    if (!direccion.searchParams.has('ver')) return;
    direccion.searchParams.delete('ver');
    window.history.replaceState(null, '', direccion);
  }, []);

  const cambiar = (armar) =>
    setEstado((e) => {
      const nuevas = armar(e.opciones);
      const igual = grupos.every((g) => nuevas[g.id] === e.opciones[g.id]);
      return igual ? e : { opciones: nuevas, antes: [...e.antes, e.opciones].slice(-30) };
    });

  return {
    opciones,
    elegir: (grupo, valor) => cambiar((o) => ({ ...o, [grupo]: valor })),
    aplicarEstilo: (estilo) =>
      cambiar((o) => ({ ...o, ...Object.fromEntries(cambiables.map((id) => [id, estilo.valores[id] ?? inicial[id]])) })),
    sorpresa: () =>
      cambiar((o) => Object.fromEntries(grupos.map((g) => [g.id, g.fijo ? o[g.id] : alAzar(g.opciones)]))),
    reiniciar: () => cambiar(() => ({ ...inicial })),
    deshacer: () =>
      setEstado((e) => (e.antes.length ? { opciones: e.antes.at(-1), antes: e.antes.slice(0, -1) } : e)),
    hayAntes: antes.length > 0,
  };
}
