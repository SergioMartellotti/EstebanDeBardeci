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
- **Letras:** Schibsted Grotesk en los títulos y en el texto (desde el 2026-12-26; antes, Playfair Display y Jost).
- **Agenda:** Detalle.
- **Videos:** de a dos.
- **Fotos:** color.
- **Menú:** centrado, liso, sin tecladito.
- **Piano para tocar:** en el inicio, entre la agenda y Glosa Piano, solo en compu (ver «Piano de una octava»).
- **Del laboratorio de piano:** el ícono de la pestaña con teclas y el menú con notas (cada sección suena como una nota de la escala). Las tarjetas del inicio van lisas y el pie, sin teclado.

Está en `src/opciones.js` (`inicial`). La botonera sigue a la vista y «Lo inicial» vuelve a esta elección. Al cambiar el diseño de entrada se cambió también la clave donde cada navegador guarda lo que probó (hoy `edb-opciones-3`): así lo que alguien había elegido antes se descarta y entra con el diseño nuevo. El ícono de `public/favicon.svg` y el `theme-color` de `index.html` son los de Esteros con teclas, para que se vean bien antes de que cargue la página.

## Lo que se tomó del rediseño (2026-12-26)

Sergio probó un rediseño entero en la rama `rediseno` (taste-skill: papel y bronce, Schibsted, portada cine; está commiteado ahí y no se publica). De ese rediseño eligió algunas piezas y pidió pasarlas a `main`, dentro del diseño de siempre:

- **Glosa Piano en el inicio:** la disposición del rediseño, en dos mitades. El video del canal (`videos.piano[2]`) va con el título adentro del cuadro (`<Video rotulo />`) y las cifras de a dos (`cifras--dos`).
- **Pie:** las secciones en dos columnas (`pie-lista--doble`). El resto del pie sigue igual.
- **Videos (Piano, Dirección y también Glosa Piano):** las medidas del rediseño. Van dentro del ancho del contenido, sin agrandarse a 1600 px en monitores grandes. Los cortos llegan a 360 px y, si los comunes quedan impares, el primero va a todo el ancho. Los espacios son de 64, 48 y 24 px. En 1920 px los comunes miden 608 px, contra 628 en el rediseño, porque el contenido de `main` es 40 px más angosto (1240 contra 1280). No se igualó para no desalinearlos de la cabecera.
- **Composición:** la foto del estreno (`fotosEstreno[1]`) a la derecha del título (`Encabezado` con `alLado`), sobre la franja de color. Con «Con foto» en la botonera, va detrás como en las demás páginas. El estreno va con el título a la izquierda y las fechas a la derecha.
- **Agenda:** el formato de «Próximos» del rediseño es una opción nueva, «Detalle», y es la de entrada. Muestra el día y el mes en un renglón, la hora debajo, y a la derecha el título, el elenco, el lugar, las obras y la nota resaltada. Va a todo el ancho del contenido. Las otras formas de la botonera siguen.
- **Schibsted Grotesk:** la de entrada en títulos y en texto. También se puede elegir en la botonera, en los dos grupos de letras.

## Páginas (rutas con `#/`)

1. **Inicio:** de arriba abajo:
   1. la portada;
   2. el cartel del premio ANBA–FNA;
   3. «Hoy»: los tres frentes (piano, dirección y composición);
   4. una biografía breve;
   5. los últimos conciertos, en versión breve: tres fechas con día, título y lugar (el detalle está en Agenda);
   6. en compu, el piano para tocar, solo en un recuadro (en el celular y en tabletas, de la agenda se pasa a Glosa Piano);
   7. GLOSA PIANO: el texto y los botones (suscribirse y ver más videos) a la izquierda; a la derecha un video con el título adentro del cuadro y las cuatro cifras de a dos;
   8. el aviso de clases.

   En el celular (hasta 640 px) se oculta la foto de la biografía breve (Esteban dirigiendo), para que el inicio no quede tan largo (pedido del 2026-12-20).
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
   - el estreno: el título a la izquierda y las dos fechas a la derecha, con todo el detalle;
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

**Pie:** en compu, el nombre, las ocho secciones en dos columnas y las redes. Cuando pasa a una sola columna (hasta 900 px), los enlaces van de a dos por renglón para que no quede tan largo.

**Animaciones al recorrer la web** (`src/revelar.js` y «Aparecer al llegar» al final de `styles.css`). Cada bloque aparece una sola vez, cuando llega a la pantalla:

- textos, títulos, tarjetas, fechas y videos suben 24 px y aparecen (0,9 s, curva `--salida`);
- las fotos se descubren de abajo hacia arriba, como un telón que sube (1,1 s, curva `--telon`), y la imagen se asienta de 106 % a su tamaño;
- los que entran juntos van uno detrás del otro, 70 ms entre cada uno. Al cambiar de página, el encabezado entra así;
- la portada y las cifras de Glosa Piano tienen su propia animación;
- con «reducir movimiento» nada se mueve: los bloques solo aparecen.

Qué se anima está en las dos listas de `src/revelar.js` (`TEXTOS` y `FOTOS`). Para sumar o sacar algo, se agrega o se borra su selector.

**Al cambiar de página** (`useCambioDePagina`, en `src/App.jsx`): sube al principio, cambia el título de la pestaña («Agenda · Esteban de Bardeci») y el foco pasa al contenido.

**Fotos:** las de Esteban son de celular y verticales. Por eso las fotos grandes entre secciones van dentro del ancho de la página y no a todo el ancho, donde se estiraban (la del Teatro Vera solo mostraba el techo). La foto de la biografía breve del inicio es un recorte vertical, centrado en Esteban. El retrato se usa en `retrato.webp` (98 KB); `retrato.jpg` queda solo para la vista previa al compartir el enlace.

**Portadas de los videos:** el cliente no quiere las miniaturas de YouTube. Para poner una portada propia:

1. guardar la imagen en `public/img/videos/portadas/`;
2. agregar `{ portada: 'archivo.jpg' }` al video en `src/data.js`;
3. si hace falta, sumar `posicion: '50% 30%'` para elegir qué parte de la foto queda a la vista.

Todo el contenido está en `src/data.js`. Para sumar un concierto se agrega un objeto a `conciertos`. Con `proximo: true`, el concierto pasa a «Próximos».

## Piano de una octava (solo en compu)

Pedido del 2026-12-22: un piano que se toque con el teclado de la compu, que no esté en el celular y que sea de una sola octava, porque las letras no alcanzan para más. Es `src/piano/PianoPc.jsx`:

- **Teclas:** de do 4 a do 5. A S D F G H J K son las blancas y W E T Y U, las negras; cada una lleva su letra escrita. También suena con el mouse.
- **Dónde:** en el inicio, entre la agenda y Glosa Piano, en un recuadro del ancho del contenido. Hasta el 2026-12-26 iba pegado a la foto grande del Teatro Vera; Sergio pidió sacarla y dejar solo el piano. Esa foto sigue en la tarjeta «Piano» del inicio, en las páginas Piano y Clases y en la portada «Escenario».
- **Cuándo aparece:** desde 901 px de ancho y con mouse (`useCompu`). En celulares y tabletas no se carga.
- **Cuándo suena:** solo si el teclado está a la vista. Si hay más de uno, suena el último que entró en pantalla. Escribiendo en un formulario no suena.
- **Aspecto:** el color de la paleta, teclas marfil, el nombre en la tapa como la marca de un piano, el paño en el color de acento y, al costado, la última nota tocada.

En la botonera, pestaña «Piano», se elige dónde va (en el inicio, en la página Piano, en los dos o en ninguno) y qué llevan escrito las teclas. También puede ir al pie de cada página.

## Botonera de opciones

Es el botón «Opciones», abajo a la derecha. También se abre sola con `?opciones` en la dirección. La elección se guarda en el navegador. Se rehízo el 2026-12-22: pasó de 14 grupos y 40 opciones a 24 grupos y 92 opciones, en cinco pestañas, con un esquema dibujado de cada opción (`src/componentes/VistaOpcion.jsx`) en los colores elegidos. En el celular es una hoja que sube desde abajo y deja ver el sitio arriba.

Abajo del panel:

- «Deshacer» vuelve un paso atrás;
- «Al azar» arma una combinación cualquiera (no toca las opciones de piano, el tamaño de los títulos, el espacio entre secciones ni las animaciones);
- «Lo inicial» vuelve al diseño de entrada;
- «Copiar elección» copia la lista de cambios y un enlace (`?ver=paleta-caoba.titulos-gloock`) que abre el sitio con ese diseño puesto. Si el navegador no deja copiar, muestra el texto para copiarlo a mano.

Los grupos que se notan en una página puntual tienen un enlace «Ver» que lleva ahí y baja hasta el lugar (`ver` y `donde`, en `src/opciones.js`). Lo que en el celular no cambia nada (`soloCompu`: el menú, el piano y lo escrito en las teclas) ahí no muestra «Ver» y aclara que hay que probarlo en una compu. El panel tiene su propia letra y colores fijos: no cambia con lo que se elige.

**Estilos.** Ocho combinaciones armadas: El de entrada, Gala, Nocturno, Partitura, Costanera, Moderno, Festival y Proscenio. Están en `estilos`, en `src/opciones.js`.

**Color y letra**

- **Colores:**
  - Lapacho: azul noche `#1d2145` y rosa lapacho `#e9a7b6`;
  - Teatro: bordó `#45141e` y dorado `#e2c27e`;
  - Río: azul petróleo `#0f3440` y arena `#e8c99d`;
  - Esteros (inicial): verde monte `#173328` y verde agua `#a9d6bb`;
  - Ciruela: berenjena `#33203d` y lila `#d6b8e6`;
  - Grafito: casi negro `#1b1c1e` y celeste `#bcd0e2`;
  - Marfil: negro de piano `#121212` y marfil `#e9dcc0`;
  - Caoba: madera `#3b1d14` y miel `#e8b48a`;
  - Cielo: azul `#123a6b` y celeste `#b7dcf5`;
  - Carnaval: magenta oscuro `#46103a` y amarillo `#f4cb66`.
- **Fondo de las páginas:** blanco (inicial), crema o noche (todo oscuro, sale del color de la paleta). Las diez paletas pasan el contraste AA (texto chico, 4,5:1) en los tres fondos.
- **Letra de los títulos:** Schibsted Grotesk (inicial), Playfair Display, Instrument Serif, Cormorant Garamond, Bodoni Moda, Libre Caslon Display, Marcellus, Gloock, Inter Tight o Antonio. Cada una tiene una escala para compensar su ancho (`--letra-escala`), y en el cartel de la portada «COMPOSITOR» se achica si no entra (`--cartel-em`).
- **Tamaño de los títulos:** chicos, medianos (inicial) o grandes.
- **Letra del texto:** Schibsted Grotesk (inicial), Jost, Hanken Grotesk, Source Serif, Nunito Sans, Libre Franklin o EB Garamond.

**Inicio y menú**

- **Portada:** Retrato (inicial), Cartel (como Lang Lang), Tarjeta (como Igor Levit), Enmarcada (el nombre sobre el fondo y el retrato en un marco) o Escenario (el Teatro Vera desde el piano).
- **Menú:** centrado (inicial) o a los lados. Lo de «a los lados» se aplica solo desde 1200 px de ancho, porque más angosto no entra en una línea.
- **Fondo del menú:** de color (inicial), claro o vidrio.

**Páginas**

- **Comienzo de cada página:** franja de color (inicial), con foto o claro.
- **Agenda** (en la página Agenda y en el estreno de Composición; el inicio tiene siempre la versión breve): detalle (inicial, la del rediseño), lista, calendario, tarjetas, cartelera (franjas de color con el día grande) o línea de tiempo.
- **Videos:** de a dos (inicial), uno por fila, destacado (el primero grande), cinta (se desliza hacia el costado) o teclado. Ningún video pasa del alto de la pantalla.
- **Fotos:** color (inicial), blanco y negro, cálidas o en los colores de la paleta (`FiltroDuotono.jsx`).
- **Forma de las fotos:** rectas (inicial), suaves, en arco o con marco.
- **Botones:** rectos (inicial), redondos, llenos o subrayados.
- **Espacio entre secciones:** amplio (inicial) o justo.
- **Animaciones:** telón (inicial), suaves o sin.

**Piano:** ver la sección anterior y el laboratorio.

Cuando el diseño quede definitivo, poner `MOSTRAR_OPCIONES = false` en `src/opciones.js`: se oculta el botón y todos ven `inicial`. Recién ahí conviene borrar de `src/main.jsx` y de `package.json` las letras que no quedaron: el navegador solo descarga las que se usan, pero el proyecto queda más liviano.

**Quedó afuera:** cambiar de octava con Z y X, una melodía guiada y otros timbres. Sumaban botones a algo que tiene que entenderse de un vistazo.

## Revisión del 2026-12-22

Repaso de toda la web en compu, tableta y celular. Lo que quedó como regla:

- **Menú sobre la portada:** detrás va una sombra (`--sombra-menu`). Sin ella, el nombre y tres secciones no se leían encima de la frente iluminada del retrato. Está medida con las diez paletas: si se cambia la foto, volver a mirarla.
- **Menú en una línea:** centrado desde 901 px; a los lados desde 1200 px, o desde 1360 px si además lleva el tecladito.
- **Menú del celular:** se cierra al tocar la página en la que ya se está, con Escape y al girar la pantalla.
- **Largo de renglón:** unas 75 letras como mucho (`--renglon`). En tabletas llegaba a 123.
- **Cifras de Glosa Piano:** el tamaño sale del ancho de su columna, para que «96,8 mil» no se parta en dos con ninguna letra ni tamaño.
- **Contacto:** los campos tienen un borde más oscuro que las líneas del resto y un contorno de color al escribir.
- **Teclado:** se puede recorrer toda la web y la botonera con Tab, y lo que tiene el foco siempre se ve.
- **Franja clara debajo del menú:** en pantallas al 125 % se colaba una línea. El contenido arranca 2 px más arriba para taparla.
- **«ANBA–FNA»** lleva un carácter invisible después del guion para que no se corte al final del renglón. Al copiarlo en un texto nuevo, copiarlo de `src/data.js`.

## Laboratorio de piano (experimental)

Pedido del usuario el 2026-12-15: probar ideas de piano y después elegir qué queda. El proyecto todavía no estaba en git, así que en lugar de una rama todo fue detrás de la botonera, **apagado de entrada**, y vive en una carpeta aparte para que sea fácil borrarlo:

- `src/piano/`: `Teclado.jsx`, `PianoPc.jsx`, `FranjaTeclado.jsx`, `VideosTeclado.jsx`, `TecladoPie.jsx`, `sonido.js`, `favicon.js` y `piano.css`;
- `src/paginas/Laboratorio.jsx`: la página `#/laboratorio`, fuera del menú, con todas las ideas juntas y sus botones para prenderlas.

El dibujo de las teclas sigue la referencia que mandó el usuario (blancas con contorno y esquinas redondeadas abajo, negras gris oscuro) con las proporciones de un piano real: negras de 58 % de ancho y 62 % de largo, corridas como en el instrumento (do♯ y fa♯ a la izquierda, re♯ y la♯ a la derecha). El sonido es sintetizado con Web Audio, sin archivos, y solo suena cuando alguien toca.

Ideas (en la botonera, casi todas en la pestaña «Piano»):

- **Videos → Teclado:** un video a la vez, grande; abajo un teclado donde cada blanca con nombre es un video. Al tocarla suena la nota y la cinta se desliza. También con flechas y deslizando con el dedo. El nombre de la tecla sale de `tecla` en `src/data.js` o, si no hay, del compositor.
- **Ícono de la pestaña:** iniciales o teclas; los dos toman los colores de la paleta (y el color de la barra del navegador también).
- **Borde del menú:** una tira de teclas bajo el menú sólido; «Progreso» la ilumina a medida que se baja.
- **Tecladito en el menú:** una octava chiquita (do 4 a do 5) a la izquierda del menú, a la altura del nombre; suena al tocar y al deslizar. Con el menú «a los lados» va justo antes de las secciones; en el celular, dentro del menú abierto y más grande.
- **Tarjetas del inicio:** una tira de teclas arriba de cada foto; al pasar el mouse, un arpegio de luz.
- **Pie de página:** un teclado de lado a lado que se puede tocar (unas 40 px por blanca) o, en compu, el piano de una octava.
- **Menú con notas:** cada sección es una nota de la escala de do; suena al hacer clic.

Para quedarse con una idea y borrar las demás: sacar sus grupos de `src/opciones.js`, sus usos (en `Cabecera.jsx`, `Pie.jsx`, `Inicio.jsx`, `Video.jsx`) y sus estilos en `piano.css`. Para borrar todo: la carpeta `src/piano/`, la página del laboratorio y esos usos.

## Tipos

- **Schibsted Grotesk:** títulos, texto, etiquetas y menú (de entrada desde el 2026-12-26).
- **Playfair Display y Jost:** la de entrada anterior; quedan en la botonera.
- **Las demás opciones de la botonera:** Instrument Serif, Cormorant Garamond, Bodoni Moda, Libre Caslon Display, Marcellus, Gloock, Inter Tight y Antonio en los títulos; Hanken Grotesk, Source Serif, Nunito Sans, Libre Franklin y EB Garamond en el texto. El navegador las descarga solo si alguien las elige.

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
