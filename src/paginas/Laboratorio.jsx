import { useEffect, useState } from 'react';
import Encabezado, { Titulo } from '../componentes/Encabezado';
import { actualidad, secciones, videos } from '../data';
import { grupos, useEleccion } from '../opciones';
import { urlFavicon } from '../piano/favicon';
import FranjaTeclado from '../piano/FranjaTeclado';
import { useCompu } from '../piano/PianoPc';
import Teclado from '../piano/Teclado';
import VideosTeclado from '../piano/VideosTeclado';
import { nombreNota, tocar } from '../piano/sonido';
import { enlace } from '../ruta';

// Laboratorio de piano: una página fuera del menú (#/laboratorio) con todas las ideas de piano juntas.
// Cada una tiene sus botones para prenderla en el sitio; son los mismos que los de la botonera.

function Usar({ grupo, texto = 'En el sitio' }) {
  const { opciones, elegir } = useEleccion();
  const g = grupos.find((x) => x.id === grupo);
  return (
    <div className="lab-usar" role="group" aria-label={`${texto}: ${g.nombre}`}>
      <span className="lab-usar-texto">{texto}</span>
      {g.opciones.map((o) => (
        <button
          key={o.id}
          type="button"
          className="lab-usar-opcion"
          aria-pressed={opciones[grupo] === o.id}
          onClick={() => elegir(grupo, o.id)}
        >
          {o.nombre}
        </button>
      ))}
    </div>
  );
}

const ESCALA = [60, 62, 64, 65, 67, 69, 71, 72];

function Tarjeta({ a, teclas }) {
  return (
    <li className="frente">
      <a href={enlace(a.ruta)} className="frente-enlace">
        {teclas && <FranjaTeclado className="frente-franja" ancho={16} arpegio />}
        <span className="frente-foto">
          <img src={a.foto.src} alt={a.foto.alt} loading="lazy" style={{ objectPosition: a.posicion }} />
        </span>
        <span className="etiqueta">{teclas ? 'Con teclas' : 'Lisa'}</span>
        <span className="frente-titulo">{a.titulo}</span>
      </a>
    </li>
  );
}

export default function Laboratorio() {
  const { opciones } = useEleccion();
  const enCompu = useCompu();
  const [ultima, setUltima] = useState(null);
  const [colores, setColores] = useState(null);

  // Los íconos de muestra usan los colores de la paleta que esté puesta.
  useEffect(() => {
    const e = getComputedStyle(document.documentElement);
    const c = (n) => e.getPropertyValue(n).trim();
    setColores({ panel: c('--panel'), acento: c('--acento'), claro: c('--sobre-panel') });
  }, [opciones.paleta]);

  return (
    <>
      <Encabezado
        etiqueta="Laboratorio"
        titulo="Ideas de piano"
        bajada="Pruebas para elegir con Esteban. Cada una se prende o se apaga acá o en Opciones; lo que no guste, se borra."
      />

      <section className="seccion" aria-labelledby="lab-teclado">
        <div className="contenedor contenedor--angosto">
          <Titulo etiqueta="1 · Para tocar" id="lab-teclado" className="titulo--centrado">
            Una octava, con las letras de la compu
          </Titulo>
          <p className="lab-texto lab-texto--centrado">
            Con las proporciones de un piano. En la compu se toca con las letras: A S D F G H J K son las blancas y W E
            T Y U, las negras. Es una sola octava porque las letras no alcanzan para más. También suena con el mouse y
            con el dedo, deslizando.
          </p>
          <Usar grupo="piano" />
          <Usar grupo="rotulos" texto="En las teclas" />
          <div className="lab-mueble">
            <Teclado
              desde={60}
              blancas={8}
              variante="piano"
              teclasPc={enCompu}
              rotulos={opciones.rotulos}
              etiqueta="Piano de prueba, una octava"
              className="lab-teclado"
              onTecla={(t) => setUltima(t.midi)}
            />
          </div>
          <p className="lab-ultima" aria-live="polite">
            {ultima ? `Sonó: ${nombreNota(ultima)}` : 'Tocá una tecla.'}
          </p>
        </div>
      </section>

      <section className="seccion seccion--gris" aria-labelledby="lab-videos">
        <div className="contenedor contenedor--videos">
          <Titulo etiqueta="2 · Videos" id="lab-videos" className="titulo--centrado">
            Cada tecla, un video
          </Titulo>
          <p className="lab-texto lab-texto--centrado">
            Un video a la vez, grande. Las blancas con nombre son los videos: al tocarlas suena la nota y la cinta se
            desliza hasta ese video. También se pasa con las flechas o deslizando el video con el dedo. Los cortos
            verticales siguen arriba, en su fila.
          </p>
          <Usar grupo="videos" texto="Videos del sitio" />
          <div className="videos-bloque">
            <VideosTeclado lista={videos.piano.filter((v) => !v.vertical)} />
          </div>
        </div>
      </section>

      <section className="seccion" aria-labelledby="lab-menu">
        <div className="contenedor">
          <Titulo etiqueta="3 · Menú" id="lab-menu" className="titulo--centrado">
            Una tira de teclas bajo el menú
          </Titulo>
          <p className="lab-texto lab-texto--centrado">
            Aparece cuando el menú se vuelve sólido, al bajar. «Progreso» la va iluminando a medida que se recorre la
            página: bajá un poco y mirá la segunda muestra.
          </p>
          <Usar grupo="cabecera" />
          <div className="lab-muestras">
            <figure className="lab-muestra">
              <div className="lab-menu-falso">
                <span className="lab-menu-nombre">Esteban de Bardeci</span>
                <span className="lab-menu-items">Biografía · Piano · Dirección · Composición</span>
              </div>
              <FranjaTeclado ancho={13} />
              <figcaption>Teclado</figcaption>
            </figure>
            <figure className="lab-muestra">
              <div className="lab-menu-falso">
                <span className="lab-menu-nombre">Esteban de Bardeci</span>
                <span className="lab-menu-items">Biografía · Piano · Dirección · Composición</span>
              </div>
              <FranjaTeclado ancho={13} progreso />
              <figcaption>Progreso</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="seccion seccion--gris" aria-labelledby="lab-tarjetas">
        <div className="contenedor">
          <Titulo etiqueta="4 · Tarjetas" id="lab-tarjetas" className="titulo--centrado">
            Un detalle en las tarjetas del inicio
          </Titulo>
          <p className="lab-texto lab-texto--centrado">
            Una tira de teclas arriba de la foto. Al pasar el mouse, las teclas se encienden de izquierda a derecha,
            como un arpegio.
          </p>
          <Usar grupo="tarjetas" />
          <ul className="frentes lab-frentes">
            <Tarjeta a={actualidad[0]} />
            <Tarjeta a={actualidad[0]} teclas />
          </ul>
        </div>
      </section>

      <section className="seccion" aria-labelledby="lab-pie">
        <div className="contenedor">
          <Titulo etiqueta="5 · Pie" id="lab-pie" className="titulo--centrado">
            Un teclado para tocar al final
          </Titulo>
          <p className="lab-texto lab-texto--centrado">
            De lado a lado, arriba del pie de cada página: entran más teclas cuanto más ancha es la pantalla. O el piano de una octava, solo en la compu. Así se ve el largo:
          </p>
          <Usar grupo="pie" />
          <div className="lab-oscuro">
            <Teclado desde={48} blancas={22} variante="tema" enfocable={false} etiqueta="Muestra del teclado del pie" />
          </div>
        </div>
      </section>

      <section className="seccion seccion--gris" aria-labelledby="lab-notas">
        <div className="contenedor contenedor--angosto">
          <Titulo etiqueta="6 · Sonido" id="lab-notas" className="titulo--centrado">
            El menú es una escala
          </Titulo>
          <p className="lab-texto lab-texto--centrado">
            Son ocho secciones, como las ocho notas de do a do. Con esta opción, al entrar a cada sección suena su
            nota. Probalo acá:
          </p>
          <Usar grupo="notas" />
          <ul className="lab-escala">
            {secciones.map((s, i) => (
              <li key={s.id}>
                <button type="button" onClick={() => tocar(ESCALA[i], 0.6)}>
                  <span>{s.nombre}</span>
                  <span className="lab-escala-nota">{nombreNota(ESCALA[i]).split(' ')[0]}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="seccion" aria-labelledby="lab-octava">
        <div className="contenedor contenedor--angosto">
          <Titulo etiqueta="7 · Menú" id="lab-octava" className="titulo--centrado">
            Un tecladito de una octava
          </Titulo>
          <p className="lab-texto lab-texto--centrado">
            Chiquito, a la izquierda del menú, para hacer sonar deslizando: se aprieta una tecla y se pasa por las
            demás sin soltar. En el celular aparece dentro del menú, más grande. Prendelo y mirá arriba a la
            izquierda.
          </p>
          <Usar grupo="octava" />
        </div>
      </section>

      <section className="seccion seccion--gris" aria-labelledby="lab-icono">
        <div className="contenedor contenedor--angosto">
          <Titulo etiqueta="8 · Pestaña" id="lab-icono" className="titulo--centrado">
            El ícono de la pestaña
          </Titulo>
          <p className="lab-texto lab-texto--centrado">
            Los dos toman los colores de la paleta elegida. A la derecha, el tamaño real en la pestaña.
          </p>
          <Usar grupo="favicon" />
          {colores && (
            <div className="lab-iconos">
              {['iniciales', 'teclas'].map((tipo) => (
                <figure key={tipo} className="lab-icono">
                  <div>
                    <img src={urlFavicon(tipo, colores)} alt="" width="96" height="96" />
                    <img src={urlFavicon(tipo, colores)} alt="" width="32" height="32" />
                    <img src={urlFavicon(tipo, colores)} alt="" width="16" height="16" />
                  </div>
                  <figcaption>{tipo === 'teclas' ? 'Teclas' : 'Iniciales'}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
