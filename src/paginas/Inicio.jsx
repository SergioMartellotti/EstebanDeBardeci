import Cifras from '../componentes/Cifras';
import Portada from '../componentes/Portada';
import Premio from '../componentes/Premio';
import { Titulo } from '../componentes/Encabezado';
import { Concierto } from '../componentes/Programa';
import Video from '../componentes/Video';
import { actualidad, biografia, conciertos, fotos, glosa, videos } from '../data';
import { useEleccion } from '../opciones';
import FranjaTeclado from '../piano/FranjaTeclado';
import PianoPc, { useCompu } from '../piano/PianoPc';
import { enlace } from '../ruta';

export default function Inicio({ portada }) {
  const { opciones } = useEleccion();
  const enCompu = useCompu();
  const conPiano = enCompu && (opciones.piano === 'inicio' || opciones.piano === 'ambos');
  return (
    <>
      <Portada variante={portada} />
      <Premio />

      {/* Lo que hace hoy: tres frentes, cada uno con su página. */}
      <section className="seccion" aria-labelledby="hoy-titulo">
        <div className="contenedor">
          <Titulo etiqueta="Hoy" id="hoy-titulo">
            Piano, dirección y composición
          </Titulo>
          <ul className="frentes">
            {actualidad.map((a) => (
              <li key={a.ruta} className="frente">
                <a href={enlace(a.ruta)} className="frente-enlace">
                  {opciones.tarjetas === 'teclas' && <FranjaTeclado className="frente-franja" ancho={16} arpegio />}
                  <span className="frente-foto">
                    <img src={a.foto.src} alt={a.foto.alt} loading="lazy" style={{ objectPosition: a.posicion }} />
                  </span>
                  <span className="etiqueta">{a.etiqueta}</span>
                  <span className="frente-titulo">{a.titulo}</span>
                  <span className="frente-texto">{a.texto}</span>
                  <span className="mas">Ver más</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Biografía breve: texto centrado a la izquierda y foto a media pantalla, como en la web de Mitsuko Uchida. */}
      <section className="bio-breve" aria-labelledby="bio-titulo">
        <div className="bio-breve-texto">
          <Titulo etiqueta="Biografía" id="bio-titulo">
            Esteban de Bardeci
          </Titulo>
          {biografia.resumen.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <a className="boton" href={enlace('biografia')}>
            Leer la biografía
          </a>
        </div>
        <div className="bio-breve-foto bio-breve-foto--dirigiendo">
          <img src={fotos.dirigiendo.src} alt={fotos.dirigiendo.alt} loading="lazy" />
        </div>
      </section>

      {/* Agenda breve: tres fechas con día, título y lugar. El detalle está en la página Agenda. */}
      <section className="seccion seccion--gris" aria-labelledby="agenda-titulo">
        <div className="contenedor contenedor--angosto">
          <Titulo etiqueta="Agenda" id="agenda-titulo" className="titulo--centrado">
            Últimos conciertos
          </Titulo>
          <div className="programa programa--breve">
            {conciertos.slice(0, 3).map((c) => (
              <Concierto key={`${c.fecha}-${c.titulo}`} c={c} />
            ))}
          </div>
          <p className="centrado">
            <a className="boton" href={enlace('agenda')}>
              Ver la agenda completa
            </a>
          </p>
        </div>
      </section>

      {/* Foto grande entre secciones, como en la web de Igor Levit. Está sacada desde el atril del piano: en la
          compu, debajo va el teclado, como si uno estuviera sentado ahí. */}
      <figure className={`banda-foto banda-foto--teatro${conPiano ? ' banda-foto--con-piano' : ''}`}>
        <img src={fotos.teatroVera.src} alt={fotos.teatroVera.alt} loading="lazy" />
        {conPiano && <PianoPc />}
        <figcaption>Teatro Oficial Juan de Vera, desde el atril del piano.</figcaption>
      </figure>

      {/* El canal, como en el rediseño: el texto y los botones de un lado; del otro, un video con el título
          adentro del cuadro y las cifras debajo, de a dos. */}
      <section className="seccion" aria-labelledby="glosa-titulo">
        <div className="contenedor glosa">
          <div className="glosa-columna">
            <Titulo etiqueta="En YouTube" id="glosa-titulo">
              GLOSA PIANO
            </Titulo>
            <p className="glosa-texto">{glosa.texto}</p>
            <div className="glosa-botones">
              <a className="boton" href={glosa.suscribirse} target="_blank" rel="noreferrer">
                Suscribirse al canal
              </a>
              <a className="boton" href={enlace('glosa-piano')}>
                Ver más videos
              </a>
            </div>
          </div>
          <div className="glosa-lado">
            <Video video={videos.piano[2]} rotulo />
            <Cifras lista={glosa.cifras} className="cifras--dos" />
          </div>
        </div>
      </section>

      <section className="aviso-clases" aria-labelledby="clases-titulo">
        <div className="contenedor aviso-clases-dentro">
          <div>
            <p className="etiqueta etiqueta--clara">Clases</p>
            <h2 id="clases-titulo" className="aviso-clases-titulo">
              Clases de piano en Corrientes y virtuales para todo el mundo
            </h2>
          </div>
          <a className="boton boton--claro" href={enlace('clases')}>
            Consultar
          </a>
        </div>
      </section>
    </>
  );
}
