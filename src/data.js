// Todos los textos, fechas, fotos y videos del sitio. Para cambiar algo del contenido, se toca acá.
// Fuentes: nota del Fondo Nacional de las Artes (21/9/2026), musicaclasica.com.ar, Identidad Correntina
// (12/7/2026), Apertura Musical (2019), el Instagram de Esteban y su canal GLOSA PIANO.
// En «ANBA–\u2060FNA», \u2060 es un carácter invisible: evita que el nombre se corte en el guion al final de un renglón.

const base = import.meta.env.BASE_URL;
export const img = (ruta) => `${base}img/${ruta}`;

export const artista = {
  nombre: 'Esteban de Bardeci',
  nombreCompleto: 'Esteban Alberto de Bardeci',
  roles: ['Pianista', 'Director', 'Compositor'],
  lugar: 'Corrientes, Argentina',
};

// Las secciones del menú. El nombre del artista, arriba, lleva al inicio.
export const secciones = [
  { id: 'biografia', nombre: 'Biografía' },
  { id: 'piano', nombre: 'Piano' },
  { id: 'direccion', nombre: 'Dirección' },
  { id: 'composicion', nombre: 'Composición' },
  { id: 'glosa-piano', nombre: 'Glosa Piano' },
  { id: 'clases', nombre: 'Clases' },
  { id: 'agenda', nombre: 'Agenda' },
  { id: 'contacto', nombre: 'Contacto' },
];

export const redes = [
  { id: 'instagram', nombre: 'Instagram', usuario: '@estebandebardeci', url: 'https://www.instagram.com/estebandebardeci/' },
  { id: 'facebook', nombre: 'Facebook', usuario: 'estebandebardeci', url: 'https://www.facebook.com/estebandebardeci/' },
  { id: 'youtube', nombre: 'YouTube', usuario: '@GlosaPiano', url: 'https://www.youtube.com/@GlosaPiano' },
  { id: 'threads', nombre: 'Threads', usuario: '@estebandebardeci', url: 'https://www.threads.com/@estebandebardeci' },
];

// Falta el correo de Esteban. Mientras esté vacío, el formulario avisa en lugar de abrir el correo.
export const contacto = {
  correo: '',
  instagram: 'https://ig.me/m/estebandebardeci',
};

export const fotos = {
  retrato: { src: img('retrato.webp'), alt: 'Esteban de Bardeci sonríe frente al piano, con una partitura abierta detrás.' },
  dirigiendo: {
    src: img('dirigiendo-beethoven.jpg'),
    alt: 'Esteban de Bardeci dirige a la Orquesta Sinfónica de Corrientes en la iglesia de La Merced, con el público detrás.',
  },
  teatroVera: {
    src: img('teatro-vera-desde-el-piano.webp'),
    alt: 'El Teatro Vera visto desde el atril del piano, durante un ensayo de la Orquesta Sinfónica de Corrientes.',
  },
  virasoro: {
    src: img('orquesta-virasoro.webp'),
    alt: 'La Orquesta de la Capacitación Instrumental de Gobernador Virasoro, con Esteban de Bardeci en el centro.',
  },
  goya: {
    src: img('feria-del-libro-goya.jpg'),
    alt: 'Esteban de Bardeci y la soprano Anabela Montes con los conductores de la transmisión, en la Feria del Libro de Goya.',
  },
  coroNacional: {
    src: img('estreno/4.webp'),
    alt: 'El Coro Nacional de Música Argentina canta en el Auditorio de Radio Nacional, con el público adelante.',
  },
};

// Fotos del 26 de noviembre de 2026 en Radio Nacional. Ph: Machado Zikala (@machadozikala).
export const fotosEstreno = [
  { src: img('estreno/1.webp'), alt: 'Esteban de Bardeci aplaude al Coro Nacional de Música Argentina, que lo aplaude a él.' },
  { src: img('estreno/2.webp'), alt: 'Coreutas del Coro Nacional de Música Argentina leen la partitura.' },
  { src: img('estreno/3.webp'), alt: 'El Coro Nacional de Música Argentina en el escenario del Auditorio de Radio Nacional.' },
  { src: img('estreno/6.webp'), alt: 'Esteban de Bardeci recibe el diploma del Concurso de Composición ANBA-FNA.' },
  { src: img('estreno/8.webp'), alt: 'Esteban de Bardeci abraza a una coreuta con el diploma en la mano.' },
  { src: img('estreno/5.webp'), alt: 'Esteban de Bardeci, sentado en la primera fila, escucha el concierto.' },
];

// --- El premio (cartel de la portada y página de Composición) ---------------------------------

export const premio = {
  titulo: 'Esteban de Bardeci ganó el Concurso de Composición ANBA–\u2060FNA 2026',
  texto:
    'Su obra «Laurentino, la alquimia misteriosa», para coro mixto a cappella, fue elegida entre 28 obras por la Academia Nacional de Bellas Artes y el Fondo Nacional de las Artes. El Coro Nacional de Música Argentina la estrenó en Buenos Aires el 25 de noviembre de 2026, bajo la dirección de Emiliano Linares.',
  obra: 'Laurentino, la alquimia misteriosa',
  jurado: 'Pablo Cetta, Marcos Franciosi y Emiliano Linares',
  cita: 'Conjuga la exploración sonora con la tradición coral, logrando un equilibrio y musicalidad destacables.',
  fuente: 'https://www.argentina.gob.ar/noticias/se-anuncio-el-ganador-del-concurso-de-composicion-anba-fna-2026',
};

// --- Lo que hace hoy (portada) ------------------------------------------------------------------

export const actualidad = [
  {
    ruta: 'piano',
    etiqueta: 'Piano',
    titulo: 'Pianista estable de la Orquesta Sinfónica de Corrientes',
    texto: 'Desde diciembre de 2026. Antes ya era pianista y maestro preparador en las producciones de la orquesta.',
    foto: fotos.teatroVera,
    posicion: '50% 30%',
  },
  {
    ruta: 'direccion',
    etiqueta: 'Dirección',
    titulo: 'Director de la Orquesta de Capacitación Instrumental de Virasoro',
    texto: 'Del Instituto Superior de Música Prof. Carmelo H. De Biasi. En 2026 cerró su tercer año con conciertos en el Teatro Vera.',
    foto: fotos.virasoro,
    posicion: '50% 52%',
  },
  {
    ruta: 'composicion',
    etiqueta: 'Composición',
    titulo: '«Laurentino, la alquimia misteriosa»',
    texto: 'Obra para coro mixto a cappella sobre la poesía de Juan L. Ortiz, ganadora del premio ANBA–\u2060FNA.',
    foto: fotosEstreno[0],
    posicion: '50% 40%',
  },
];

// --- Biografía ------------------------------------------------------------------------------------

export const biografia = {
  destacado: 'Ganador del Concurso de Composición ANBA–\u2060FNA 2026 con «Laurentino, la alquimia misteriosa»',
  parrafos: [
    'Esteban de Bardeci es pianista, director de orquesta y compositor argentino. Vive en Corrientes, donde es pianista estable de la Orquesta Sinfónica de Corrientes y dirige la Orquesta de Capacitación Instrumental del Instituto Superior de Música Prof. Carmelo H. De Biasi, en Gobernador Virasoro.',
    'Empezó a estudiar piano con Rosa Irala en Formosa, siguió en el Instituto Superior de Artes Oscar Alberto Albertazzi y, ya en La Plata, con Elsa Carranza. Es licenciado en Música con orientación en Composición por la Universidad Nacional de La Plata, donde estudió con Francisco del Pino, y licenciado en Artes Musicales con orientación en Dirección Orquestal por la Universidad Nacional de las Artes. Se formó en dirección con Leandro Valiente, Luis Gorelik y Annunziata Tomaro, y tiene formación superior en piano y en música contemporánea.',
    'En 2026 ganó el Concurso de Composición ANBA–\u2060FNA con «Laurentino, la alquimia misteriosa», una obra para coro mixto a cappella sobre la poesía de Juan L. Ortiz que estrenó el Coro Nacional de Música Argentina. Antes había recibido una mención en el Concurso Público Nacional de Composición de la Orquesta Sinfónica Nacional.',
    'Desde 2017 trabaja en programas socioeducativos de orquestas infanto-juveniles, al frente de distintas agrupaciones. Fue pianista acompañante de la cátedra de canto del Conservatorio Alberto Williams de Chivilcoy y, antes de ser pianista estable de la Sinfónica de Corrientes, trabajó como pianista y maestro preparador en sus producciones. Como director se presentó con la Orquesta Sinfónica de Corrientes y con la Orquesta Sinfónica de la Fundación Cultural Patagonia, y tuvo a su cargo la zarzuela «Luisa Fernanda» con la compañía Litoral Lírica.',
    'Desde 2012 lleva adelante GLOSA PIANO, un canal de YouTube con casi cien mil suscriptores donde graba acompañamientos de piano para que cantantes líricos de todo el mundo puedan estudiar y cantar, y donde comparte conciertos y videos sobre ópera y grandes voces. Da clases de piano en Corrientes y de manera virtual.',
  ],
  resumen: [
    'Esteban de Bardeci es pianista, director de orquesta y compositor argentino. Vive en Corrientes, donde es pianista estable de la Orquesta Sinfónica de Corrientes y dirige la Orquesta de Capacitación Instrumental de Gobernador Virasoro.',
    'Es licenciado en Composición por la Universidad Nacional de La Plata y en Dirección Orquestal por la Universidad Nacional de las Artes. En 2026 ganó el Concurso de Composición ANBA–\u2060FNA, y desde 2012 lleva adelante GLOSA PIANO, un canal con casi cien mil suscriptores.',
  ],
  cita: {
    texto: 'La música es una de las herramientas más fuertes para la inclusión social y para darle un futuro a los pibes.',
    fuente: 'Esteban de Bardeci, en la Feria del Libro de Goya (2026)',
  },
};

// Formación, en el formato de programa de mano (nombre a la izquierda, detalle a la derecha).
export const formacion = [
  {
    titulo: 'Piano',
    filas: [
      { izq: 'Rosa Irala', der: 'Formosa' },
      { izq: 'Instituto Superior de Artes', der: 'Oscar Alberto Albertazzi, Formosa' },
      { izq: 'Elsa Carranza', der: 'La Plata' },
    ],
  },
  {
    titulo: 'Composición',
    filas: [
      { izq: 'Francisco del Pino', der: 'Composición' },
      { izq: 'Licenciatura en Música', der: 'Orientación en Composición, Facultad de Bellas Artes, UNLP' },
    ],
  },
  {
    titulo: 'Dirección',
    filas: [
      { izq: 'Leandro Valiente', der: 'Dirección orquestal' },
      { izq: 'Luis Gorelik', der: 'Dirección orquestal, tutor de la tesis' },
      { izq: 'Annunziata Tomaro', der: 'Dirección orquestal' },
      { izq: 'Licenciatura en Artes Musicales', der: 'Orientación en Dirección Orquestal, Universidad Nacional de las Artes' },
    ],
  },
];

export const reconocimientos = [
  { izq: '2026', der: 'Premio del Concurso de Composición ANBA–\u2060FNA, por «Laurentino, la alquimia misteriosa»' },
  { izq: 'Mención', der: 'Concurso Público Nacional de Composición de la Orquesta Sinfónica Nacional' },
];

// --- Agenda (formato de programa de mano, como en la web de Igor Levit) ---------------------------
// Cada concierto: la fecha («13 dic 2026», o «Nov 2026» si no tiene día), el día de la semana y la hora;
// después título, elenco, lugar y programa.
// Para sumar uno nuevo, copiar un bloque. Los que tengan `proximo: true` van arriba, en «Próximos».

export const conciertos = [
  {
    fecha: '13 dic 2026',
    titulo: 'Serenatas italianas',
    elenco: 'Germán Torres, Virginia Bruzzo y Sergio Casco, canto · Esteban de Bardeci, piano',
    hora: 'Domingo, 20 h',
    lugar: 'Parroquia San Juan Bautista, Corrientes',
    programa: ['Canciones de Francesco Paolo Tosti y otras páginas italianas'],
    nota: 'Concierto de la Fundación Incanto',
    rol: 'piano',
  },
  {
    fecha: '26 nov 2026',
    titulo: 'Lo que hacen las palabras',
    elenco: 'Coro Nacional de Música Argentina · Emiliano Linares, dirección',
    hora: 'Jueves, 19 h',
    lugar: 'Auditorio de Radio Nacional, Maipú 555, Buenos Aires',
    programa: ['Esteban de Bardeci: «Laurentino, la alquimia misteriosa»'],
    nota: 'Con la entrega de los reconocimientos del Concurso ANBA–\u2060FNA',
    rol: 'composicion',
  },
  {
    fecha: '25 nov 2026',
    titulo: 'Lo que hacen las palabras',
    elenco: 'Coro Nacional de Música Argentina · Emiliano Linares, dirección',
    hora: 'Miércoles, 19:30 h',
    lugar: 'Catedral Anglicana San Juan Bautista, 25 de Mayo 276, Buenos Aires',
    programa: ['Esteban de Bardeci: «Laurentino, la alquimia misteriosa» (estreno)'],
    nota: 'Estreno de la obra ganadora del premio ANBA–\u2060FNA',
    rol: 'composicion',
  },
  {
    fecha: 'Nov 2026',
    titulo: 'Cierre del tercer año',
    elenco: 'Orquesta y Coro de la Capacitación Instrumental de Virasoro · Esteban de Bardeci, dirección',
    lugar: 'Teatro Oficial Juan de Vera, Casa del Bicentenario de Virasoro y Hospital Pediátrico de Corrientes',
    programa: ['«Carnavalito del duende», entre otras obras'],
    rol: 'direccion',
  },
  {
    fecha: '13 nov 2026',
    titulo: 'Clásicos en violín y piano',
    elenco: 'Juan José Fernández Álvarez, violín · Esteban de Bardeci, piano',
    hora: 'Viernes, 21 h',
    lugar: 'Aula Magna del Colegio Nacional, Corrientes',
    programa: ['Mozart, Brahms y Bizet, y grandes temas del cine'],
    nota: 'A beneficio de la Cooperadora del colegio',
    rol: 'piano',
  },
];

// --- Piano ------------------------------------------------------------------------------------------

export const piano = {
  intro:
    'Solista, pianista de orquesta y, sobre todo, compañero de cantantes. Esteban toca el repertorio lírico y de cámara con la misma atención que pone en los acompañamientos que graba para su canal.',
  orquesta: {
    titulo: 'Pianista estable de la Orquesta Sinfónica de Corrientes',
    parrafos: [
      'El 2 de diciembre de 2026 tuvo su primer ensayo como pianista estable de la Orquesta Sinfónica de Corrientes, en el Teatro Oficial Juan de Vera. Llegó después de años de trabajo con la orquesta como pianista y maestro preparador en sus producciones.',
      'Con esa misma orquesta dio su concierto de egreso de la Licenciatura en Dirección Orquestal, en 2023.',
    ],
  },
  colaboraciones: [
    { izq: 'Fundación Incanto', der: '«Serenatas italianas», con Germán Torres, Virginia Bruzzo y Sergio Casco (2026)' },
    { izq: 'Juan José Fernández Álvarez', der: '«Clásicos en violín y piano», Colegio Nacional de Corrientes (2026)' },
    { izq: 'Anabela Montes', der: 'Williams y Guastavino en la Feria del Libro de Goya (2026)' },
    { izq: 'Andreita Fusco', der: 'Piano y voz en el Teatro Vera de Corrientes' },
    { izq: 'Juan Marcos Wright', der: '«Dichterliebe», de Schumann, versión completa' },
    { izq: 'Conservatorio Alberto Williams', der: 'Pianista acompañante de la cátedra de canto de Sandra Coviello, Chivilcoy' },
  ],
};

// --- Dirección --------------------------------------------------------------------------------------

export const direccion = {
  intro:
    'Director de orquestas escuela desde 2017 y licenciado en Dirección Orquestal por la Universidad Nacional de las Artes. Para Esteban, una orquesta es también una manera de abrirles una puerta a los chicos.',
  virasoro: {
    titulo: 'Orquesta de Capacitación Instrumental de Gobernador Virasoro',
    parrafos: [
      'Dirige la orquesta de la Capacitación Instrumental del Instituto Superior de Música Prof. Carmelo H. De Biasi, en su subsede de Gobernador Virasoro: chicos, jóvenes y adultos que en noviembre de 2026 cerraron su tercer año de trabajo.',
      'Ese cierre los llevó a la Casa del Bicentenario de Virasoro, al Hospital Pediátrico de Corrientes y al escenario del Teatro Oficial Juan de Vera, donde la orquesta y el coro de la Capacitación hicieron el «Carnavalito del duende».',
    ],
  },
  trayectoria: [
    { izq: 'Orquesta Sinfónica de Corrientes', der: 'Director invitado. Beethoven, Sinfonía n.º 7, y Gounod, Petite symphonie (2023)' },
    { izq: 'Orquesta Sinfónica FCP', der: 'Fundación Cultural Patagonia. Beethoven, Sinfonía n.º 5, y Rossini, obertura de «L’italiana in Algeri»' },
    { izq: 'Litoral Lírica', der: 'Dirección general y arreglo orquestal (con Gabriela Escobar) de la zarzuela «Luisa Fernanda», de Moreno Torroba' },
    { izq: 'Orquestas infanto-juveniles', der: 'Director de distintas agrupaciones en programas socioeducativos, desde 2017' },
  ],
};

// --- Composición -------------------------------------------------------------------------------------

export const composicion = {
  sobreLaObra: [
    'La obra nace de la poesía de Juan Laurentino Ortiz, el poeta entrerriano que escribió sobre los ríos del litoral sin embellecerlos: con sonidos, texturas y, sobre todo, con la gente que vive en sus orillas, en la pobreza y la precariedad.',
    'Esteban la pensó como una pieza músico-teatral, para que las palabras tengan la fuerza necesaria para ser escuchadas. Del río no le importan la transparencia ni los colores, sino las personas. La obra vuelve a preguntar si de verdad vimos lo que pasó delante de nuestros ojos, para humanizar el paisaje y volverlo territorio.',
  ],
  estrenos: ['25 nov 2026', '26 nov 2026'],
  creditoFotos: 'Fotos del 26 de noviembre en Radio Nacional: Machado Zikala.',
};

// --- GLOSA PIANO -------------------------------------------------------------------------------------

export const glosa = {
  url: 'https://www.youtube.com/@GlosaPiano',
  suscribirse: 'https://www.youtube.com/@GlosaPiano?sub_confirmation=1',
  cafecito: 'https://cafecito.app/glosapiano',
  paypal: 'https://www.paypal.com/donate?hosted_button_id=HKD3N6LEZ89PE',
  cifras: [
    { numero: '96,8 mil', texto: 'suscriptores' },
    { numero: '16,4 M', texto: 'reproducciones' },
    { numero: '+1000', texto: 'videos' },
    { numero: '2012', texto: 'en YouTube desde' },
  ],
  texto:
    'GLOSA PIANO es el canal de YouTube de Esteban. Allí graba la parte de piano de arias, canciones de cámara y canciones argentinas, con la partitura y la letra en pantalla, para que cantantes de todo el mundo puedan estudiar y cantar con un acompañamiento real. También sube sus conciertos y videos donde cuenta la historia de la ópera y de sus grandes voces.',
};

// Videos. `vertical: true` son los cortos de YouTube (formato de celular).
// Portada propia en lugar de la miniatura de YouTube: guardar la imagen en public/img/videos/portadas/
// y sumar { portada: 'archivo.jpg' } al video. Con `posicion` (por ejemplo '50% 30%') se elige qué parte
// de la foto queda a la vista si hay que recortarla.
const v = (id, titulo, detalle, extra = {}) => ({
  id,
  titulo,
  detalle,
  miniatura: img(extra.portada ? `videos/portadas/${extra.portada}` : `videos/${id}${extra.vertical ? '-v' : ''}.jpg`),
  ...extra,
});

export const videos = {
  piano: [
    v('xiWGFQNT5dc', 'Chopin · Estudio op. 25 n.º 5', 'Capilla del Palacio Servente, Conservatorio de La Plata', { vertical: true }),
    v('RYCFGe8PhzA', 'Albéniz · Asturias (Leyenda)', 'Piano solo', { vertical: true }),
    v('1rf8iTajYlo', 'What a Wonderful World / Over the Rainbow', 'Con Andreita Fusco, en el Teatro Vera de Corrientes', { tecla: 'Wonderful World' }),
    v('RECC8AYcCkw', 'Schumann · Dichterliebe, op. 48', 'Con el tenor Juan Marcos Wright, versión completa'),
    v('cS9jo6axihM', 'Puccini · O mio babbino caro', 'Con la soprano Celeste Olivera'),
    v('DU4nqpxqdF8', 'Cherubini · Solitario bosco ombroso', 'Con Candela Palau y Sandra Coviello'),
  ],
  direccion: [
    v('FuiFKnSQ49s', 'Beethoven · Sinfonía n.º 7, completa', 'Orquesta Sinfónica de Corrientes, iglesia de La Merced, 2023', { tecla: 'Beethoven 7' }),
    v('QhDG3V_AGM0', 'Beethoven 7 con tormenta de verdad', 'La tormenta empezó en pleno concierto', { vertical: true }),
    v('Ui0ERNnUfXQ', 'Beethoven 7 · Allegro con brio', 'Orquesta Sinfónica de Corrientes', { vertical: true }),
    v('hR9MnfAUbHo', 'Gounod · Petite symphonie', 'Vientos de la Orquesta Sinfónica de Corrientes'),
    v('3E6oNhikRYQ', 'Beethoven · Sinfonía n.º 5, I', 'Orquesta Sinfónica de la Fundación Cultural Patagonia', { tecla: 'Beethoven 5' }),
    v('Hg1gt-rQ56c', 'Rossini · L’italiana in Algeri, obertura', 'Orquesta Sinfónica de la Fundación Cultural Patagonia'),
    v('GZy1GE-boVQ', 'Moreno Torroba · Luisa Fernanda', 'Zarzuela completa con Litoral Lírica y el coro Koruí', { tecla: 'Luisa Fernanda' }),
  ],
  acompanamientos: [
    v('LQzfFFiYVIo', 'Guastavino · El clavel del aire blanco', '26 mil reproducciones'),
    v('-NKOWDCkOfM', 'Donizetti · Una furtiva lagrima', '17 mil reproducciones'),
    v('nvf8wHIHDvs', 'Puccini · O mio babbino caro', '16 mil reproducciones'),
    v('sWfRmJ5akX4', 'Guastavino · Se equivocó la paloma', '12 mil reproducciones'),
  ],
  opera: [
    v('KfamRHkhZNg', 'Jonas Kaufmann, el tenor más juzgado', '22 mil reproducciones', { tecla: 'Kaufmann' }),
    v('nYauL1Xyzak', 'O mio babbino caro: Nadine Sierra y Sally Matthews', 'Reacción y análisis', { tecla: 'Babbino caro' }),
    v('WRx5ZnVxUKI', 'Cuando Rossini se cansó de que le mintieran', 'La improvisación vocal en la ópera', { tecla: 'Rossini' }),
    v('iclr1F1IGgo', 'El día que nació el do de pecho', 'Una historia que cambió la ópera', { tecla: 'Do de pecho' }),
  ],
};

// --- Clases ---------------------------------------------------------------------------------------

export const clases = {
  intro: 'Clases de piano presenciales en Corrientes y virtuales para alumnos de cualquier lugar del mundo.',
  modalidades: [
    {
      titulo: 'En Corrientes',
      texto: 'Clases individuales, en persona. Para coordinar el lugar, los días y los horarios, escribile a Esteban.',
    },
    {
      titulo: 'Virtuales',
      texto: 'Por videollamada, desde cualquier país. La misma clase, con el piano de cada uno.',
    },
  ],
  experiencia:
    'Esteban trabaja con alumnos desde 2017 en orquestas escuela, y en su canal miles de cantantes estudian con sus grabaciones.',
};
