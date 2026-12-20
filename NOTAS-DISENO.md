# Esteban de Bardeci: notas de diseño

## Dirección (versión 1, diciembre de 2026)

Un sitio de perfil profesional para un pianista, director y compositor de Corrientes. Las ideas salen de las referencias que pasó el cliente:

- **Lang Lang:** la portada «Cartel». El retrato ocupa la mitad izquierda y un panel de color la derecha, con tipografía de afiche. El nombre y el menú van centrados arriba.
- **Mitsuko Uchida:**
  - el recuadro de color del premio: título en mayúsculas, un párrafo y el botón «Leer más»;
  - la biografía: etiqueta, nombre grande, una línea en negrita y la foto en blanco y negro con un bloque oscuro corrido detrás.
- **Maria João Pires:** el sitio tiene varias páginas, no solo un inicio.
- **Igor Levit:**
  - la estética sobria;
  - las listas de programa de mano con líneas de puntos (formación, reconocimientos, trayectoria). En la agenda no le gustaron al cliente: las fechas van como calendario (día grande, mes y hora a la izquierda, sin puntos);
  - fotos a todo el ancho que cortan la página;
  - franjas gris claro.

Para que no se parezca a Sonora ni a Amalia Del Giudice:

- tipografías y colores propios;
- menú centrado;
- portada de afiche, sin texto y foto a mitades.

## Diseño de entrada (diciembre de 2026)

Es lo que ve cualquiera al entrar. Desde ahí se puede probar todo con la botonera:

- **Portada:** Retrato (foto entera con el nombre encima).
- **Colores:** Esteros, verde monte `#173328` y verde agua `#a9d6bb`.
- **Letras:** Playfair Display en los títulos y Jost en el texto.
- **Agenda:** Lista.
- **Videos:** de a dos.
- **Fotos:** color.
- **Menú:** centrado, liso, sin tecladito.
- **Del laboratorio de piano:** el ícono de la pestaña con teclas y el menú con notas (cada sección suena como una nota de la escala). Las tarjetas del inicio van lisas y el pie, sin teclado.

Está en `src/opciones.js` (`inicial`). La botonera sigue a la vista y «Lo inicial» vuelve a esta elección. Al cambiar el diseño de entrada se cambió también la clave donde cada navegador guarda lo que probó (`edb-opciones-2`): así lo que alguien había elegido antes se descarta y entra con el diseño nuevo. El ícono de `public/favicon.svg` y el `theme-color` de `index.html` son los de Esteros con teclas, para que se vean bien antes de que cargue la página.

## Páginas (rutas con `#/`)

1. **Inicio:** de arriba abajo:
   1. la portada;
   2. el cartel del premio ANBA–FNA;
   3. «Hoy»: los tres frentes (piano, dirección y composición);
   4. una biografía breve;
   5. los últimos conciertos, en versión breve: tres fechas con día, título y lugar (el detalle está en Agenda);
   6. la foto del Teatro Vera desde el piano;

   En el celular (hasta 640 px) se ocultan la foto de la biografía breve (Esteban dirigiendo) y la del Teatro Vera, para que el inicio no quede tan largo (pedido del 2026-12-20).
   7. GLOSA PIANO, con cifras y tres videos;
   8. el aviso de clases.
2. **Biografía:**
   - el texto completo con el retrato fijo al costado;
   - una foto del Coro Nacional en el estreno;
   - formación y reconocimientos.
3. **Piano:**
   - pianista estable de la Sinfónica de Corrientes;
   - colaboraciones con cantantes e instrumentistas;
   - la Feria del Libro de Goya con Anabela Montes;
   - videos.
4. **Dirección:**
   - la Orquesta de Capacitación Instrumental de Virasoro;
   - la cita sobre la inclusión;
   - las orquestas y producciones que dirigió;
   - videos.
5. **Composición:** «Laurentino, la alquimia misteriosa»:
   - sobre la obra y la cita del jurado;
   - el programa del estreno;
   - la galería del 26 de noviembre.

   Los datos del concurso y el enlace al anuncio oficial se sacaron a pedido del cliente. Cuando Esteban mande su catálogo, va acá una lista de obras.
6. **Glosa Piano:**
   - las cifras del canal. Cuentan desde cero cuando aparecen en pantalla, acá y en el inicio (`src/componentes/Cifras.jsx`): 1,6 s cada una, una detrás de la otra, con la curva `--salida`. El año (2012) no cuenta, solo aparece; con «reducir movimiento» ninguna cuenta. Para cambiar una cifra alcanza con editarla en `src/data.js`, con coma decimal y lo que quiera antes o después («96,8 mil», «+1000»);
   - dos bloques de videos: acompañamientos y ópera. Los videos de Esteban tocando y dirigiendo van solo en Piano y Dirección;
   - el recuadro para apoyar el canal (Cafecito y PayPal).
7. **Clases:** las modalidades (presencial en Corrientes y virtual) y un botón que lleva al formulario con «Clases de piano» ya elegido (`#/contacto/clases`).
8. **Agenda:**
   - «Próximos», que hoy está vacío y manda a Instagram;
   - los conciertos pasados, agrupados por año.
9. **Contacto:** el formulario y las redes.

**Pie:** en compu, el nombre y dos columnas (secciones y redes). Cuando pasa a una sola columna (hasta 900 px), los enlaces van de a dos por renglón para que no quede tan largo.

**Animaciones al recorrer la web** (`src/revelar.js` y «Aparecer al llegar» al final de `styles.css`). Cada bloque aparece una sola vez, cuando llega a la pantalla:

- textos, títulos, tarjetas, fechas y videos suben 24 px y aparecen (0,9 s, curva `--salida`);
- las fotos se descubren de abajo hacia arriba, como un telón que sube (1,1 s, curva `--telon`), y la imagen se asienta de 106 % a su tamaño;
- los que entran juntos van uno detrás del otro, 70 ms entre cada uno. Al cambiar de página, el encabezado entra así;
- la portada y las cifras de Glosa Piano tienen su propia animación;
- con «reducir movimiento» nada se mueve: los bloques solo aparecen.

Qué se anima está en las dos listas de `src/revelar.js` (`TEXTOS` y `FOTOS`). Para sumar o sacar algo, se agrega o se borra su selector.

**Fotos:** las de Esteban son de celular y verticales. Por eso las fotos grandes entre secciones van dentro del ancho de la página y no a todo el ancho, donde se estiraban (la del Teatro Vera solo mostraba el techo). La foto de la biografía breve del inicio es un recorte vertical, centrado en Esteban.

**Portadas de los videos:** el cliente no quiere las miniaturas de YouTube. Para poner una portada propia:

1. guardar la imagen en `public/img/videos/portadas/`;
2. agregar `{ portada: 'archivo.jpg' }` al video en `src/data.js`;
3. si hace falta, sumar `posicion: '50% 30%'` para elegir qué parte de la foto queda a la vista.

Todo el contenido está en `src/data.js`. Para sumar un concierto se agrega un objeto a `conciertos`. Con `proximo: true`, el concierto pasa a «Próximos».

## Botonera de opciones

Es el botón «Opciones», abajo a la derecha. También se abre sola con `?opciones` en la dirección. La elección se guarda en el navegador. Abajo del panel:

- «Al azar» arma una combinación cualquiera;
- «Copiar elección» la copia como texto para mandarla;
- «Lo inicial» vuelve a la elección de arriba.

Los grupos que se notan en una página puntual tienen un enlace «Ver» que lleva ahí (Agenda, Piano, Biografía). El panel tiene su propia letra y colores fijos: no cambia con lo que se elige.

- **Portada:**
  - Cartel (como Lang Lang);
  - Tarjeta (foto entera y tarjeta blanca, como Igor Levit);
  - Retrato (inicial: foto entera con el nombre encima).
- **Colores:**
  - Lapacho: azul noche `#1d2145` y rosa lapacho `#e9a7b6`;
  - Teatro: bordó `#45141e` y dorado `#e2c27e`;
  - Río: azul petróleo `#0f3440` y arena `#e8c99d`;
  - Esteros (inicial): verde monte `#173328` y verde agua `#a9d6bb`;
  - Ciruela: berenjena `#33203d` y lila `#d6b8e6`;
  - Grafito: casi negro `#1b1c1e` y celeste `#bcd0e2`.

  Todas pasan el contraste AA (texto chico, 4,5:1) sobre blanco y sobre el gris.
- **Letra de los títulos:** Instrument Serif (angosta y de afiche), Cormorant Garamond (clásica, de libro), Bodoni Moda (de partituras y sellos discográficos), Playfair Display (inicial, de revista) o Inter Tight (sin serifa, moderna). Cada una tiene una escala para compensar su ancho, y en el cartel de la portada «COMPOSITOR» se achica si no entra (`--cartel-em`).
- **Letra del texto:** Hanken Grotesk, Jost (inicial, geométrica) o Source Serif (con serifa, de lectura).
- **Agenda** (en la página Agenda y en el estreno de Composición; el inicio tiene siempre la versión breve):
  - Calendario: el día grande a la izquierda y todo el detalle;
  - Tarjetas: dos tarjetas blancas por fila;
  - Lista (inicial): un renglón por fecha, con título, elenco y lugar.
- **Videos:**
  - De a dos (inicial): los cortos en una fila y dos videos por fila, lo más grandes posible;
  - Uno por fila: casi a pantalla completa, como Lang Lang.

  En los dos casos, ningún video pasa del alto de la pantalla. Si un grupo tiene una cantidad impar, el primero va solo y grande.
- **Fotos:** color (inicial) o blanco y negro, como en las webs de Uchida y Pires.
- **Menú:** centrado (inicial) o a los lados: el nombre a la izquierda y las secciones a la derecha. Lo de «a los lados» se aplica solo desde 1200 px de ancho, porque más angosto no entra en una línea.

Cuando el diseño quede definitivo, poner `MOSTRAR_OPCIONES = false` en `src/opciones.js`: se oculta el botón y todos ven `inicial`. Recién ahí conviene borrar de `src/main.jsx` y de `package.json` las letras que no quedaron: el navegador solo descarga las que se usan, pero el proyecto queda más liviano.

## Laboratorio de piano (experimental)

Pedido del usuario el 2026-12-15: probar ideas de piano y después elegir qué queda. El proyecto todavía no estaba en git, así que en lugar de una rama todo fue detrás de la botonera, **apagado de entrada**, y vive en una carpeta aparte para que sea fácil borrarlo:

- `src/piano/`: `Teclado.jsx`, `FranjaTeclado.jsx`, `VideosTeclado.jsx`, `TecladoPie.jsx`, `sonido.js`, `favicon.js` y `piano.css`;
- `src/paginas/Laboratorio.jsx`: la página `#/laboratorio`, fuera del menú, con todas las ideas juntas y sus botones para prenderlas.

El dibujo de las teclas sigue la referencia que mandó el usuario (blancas con contorno y esquinas redondeadas abajo, negras gris oscuro) con las proporciones de un piano real: negras de 58 % de ancho y 62 % de largo, corridas como en el instrumento (do♯ y fa♯ a la izquierda, re♯ y la♯ a la derecha). El sonido es sintetizado con Web Audio, sin archivos, y solo suena cuando alguien toca.

Ideas (grupos de la botonera, bajo «Laboratorio de piano»):

- **Videos → Teclado:** un video a la vez, grande; abajo un teclado donde cada blanca con nombre es un video. Al tocarla suena la nota y la cinta se desliza. También con flechas y deslizando con el dedo. El nombre de la tecla sale de `tecla` en `src/data.js` o, si no hay, del compositor.
- **Ícono de la pestaña:** iniciales o teclas; los dos toman los colores de la paleta (y el color de la barra del navegador también).
- **Borde del menú:** una tira de teclas bajo el menú sólido; «Progreso» la ilumina a medida que se baja.
- **Tecladito en el menú:** una octava chiquita (do 4 a do 5) a la izquierda del menú, a la altura del nombre; suena al tocar y al deslizar. Con el menú «a los lados» va justo antes de las secciones; en el celular, dentro del menú abierto y más grande.
- **Tarjetas del inicio:** una tira de teclas arriba de cada foto; al pasar el mouse, un arpegio de luz.
- **Pie de página:** un teclado de lado a lado que se puede tocar (unas 40 px por blanca).
- **Menú con notas:** cada sección es una nota de la escala de do; suena al hacer clic.

Para quedarse con una idea y borrar las demás: sacar sus grupos de `src/opciones.js`, sus usos (en `Cabecera.jsx`, `Pie.jsx`, `Inicio.jsx`, `Video.jsx`) y sus estilos en `piano.css`. Para borrar todo: la carpeta `src/piano/`, la página del laboratorio y esos usos.

## Tipos

- **Playfair Display:** títulos (de entrada).
- **Jost:** el texto, las etiquetas y el menú (de entrada).
- **Instrument Serif, Cormorant Garamond, Bodoni Moda, Inter Tight, Hanken Grotesk y Source Serif:** las otras opciones de la botonera. El navegador las descarga solo si alguien las elige.

Todas van por fontsource, sin depender de Google Fonts.

## Fuentes del contenido

- **Instagram @estebandebardeci:** fotos y fechas de 2026.
- **YouTube @GlosaPiano:** videos y miniaturas.
- **argentina.gob.ar:** el anuncio del premio.
- **musicaclasica.com.ar y el flyer del CoNaMA:** el programa del estreno.
- **identidadcorrentina.com.ar:** la Feria del Libro de Goya.
- **aperturamusical.com (2019):** la formación.

Facebook no se pudo revisar porque pide iniciar sesión.

**Ojo con el lugar del estreno.** Según gob.ar, el estreno era en el Palacio Libertad. El flyer del CoNaMA, musicaclasica.com.ar y el posteo de Esteban dicen otra cosa, y el sitio usa esta versión:

- 25 de noviembre en la Catedral Anglicana San Juan Bautista (estreno);
- 26 de noviembre en el Auditorio de Radio Nacional, con la entrega de reconocimientos.

Las fotos del estreno son de Machado Zikala. El crédito está en la galería y en el pie.

## Falta de Esteban

- **Correo de contacto.** Mientras esté vacío en `src/data.js` (`contacto.correo`), el formulario avisa y no envía nada.
- **WhatsApp**, si quiere mostrarlo.
- **Fotos propias en alta**, con el nombre de cada fotógrafo. El retrato de la portada es el de la nota de gob.ar.
- **Su permiso para la foto de Goya:** aparecen los conductores de la transmisión.
- **El año de la mención** en el Concurso Público Nacional de Composición de la Orquesta Sinfónica Nacional.
- **Su catálogo de obras**, si quiere una lista en Composición.
- **Datos de las clases:** niveles, edades, duración y si cobra por clase o por mes.
- **Próximos conciertos de 2027.** En la agenda quedan solo los de 2026: el cliente pidió sacar el concierto de egreso de 2023 y el de Goya de julio de 2026.
- **Portadas propias para los videos**, en lugar de las miniaturas de YouTube.
- **Su opinión:** si confirma que dirige o solo toca en cada proyecto nombrado, y qué secciones quiere sumar (dijo que iba a nombrar más).
- **Dominio.** Por ahora está publicado en GitHub Pages, en `sergiomartellotti.github.io/EstebanDeBardeci/`. Con dominio propio, cambiar `base` a `'/'` en `vite.config.js`.

## Cómo verlo

```
npm install
npm run dev
```

Para publicar: push a `main`. GitHub Actions (`.github/workflows/publicar.yml`) compila y publica en GitHub Pages; en Settings → Pages, la fuente tiene que ser «GitHub Actions».
