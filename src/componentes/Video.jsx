import { useState } from 'react';
import { useEleccion } from '../opciones';
import VideosTeclado from '../piano/VideosTeclado';

// Un video de YouTube que carga el reproductor recién cuando se lo toca (la página queda liviana).
// Con `rotulo` (el del canal en el inicio, como en el rediseño) el título va dentro del cuadro, junto al botón.
export default function Video({ video, rotulo = false }) {
  const [activo, setActivo] = useState(false);
  const clase = `video${video.vertical ? ' video--vertical' : ''}${rotulo ? ' video--rotulo' : ''}`;

  return (
    <figure className={clase}>
      <div className="video-marco">
        {activo ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.titulo}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" className="video-boton" onClick={() => setActivo(true)}>
            <img
              src={video.miniatura}
              alt=""
              loading="lazy"
              style={video.posicion ? { objectPosition: video.posicion } : undefined}
            />
            {rotulo ? (
              <span className="video-rotulo">
                <span className="video-play" aria-hidden="true" />
                <span className="video-texto">
                  <span>
                    <span className="visualmente-oculto">Reproducir: </span>
                    {video.titulo}
                  </span>
                  {video.detalle && <small>{video.detalle}</small>}
                </span>
              </span>
            ) : (
              <>
                <span className="video-play" aria-hidden="true" />
                <span className="visualmente-oculto">Reproducir: {video.titulo}</span>
              </>
            )}
          </button>
        )}
      </div>
      {!rotulo && (
        <figcaption>
          <span className="video-titulo">{video.titulo}</span>
          {video.detalle && <span className="video-detalle">{video.detalle}</span>}
        </figcaption>
      )}
    </figure>
  );
}

// Primero los cortos (verticales), todos en una fila; después los videos comunes, lo más grandes posible:
// de a dos por fila o uno por fila, según la botonera. Si quedan impares, el primero ocupa la fila entera.
// Con «Teclado» (experimental) los comunes van en un carrusel que se maneja con un teclado de piano.
export function Videos({ lista }) {
  const { opciones } = useEleccion();
  const cortos = lista.filter((v) => v.vertical);
  const comunes = lista.filter((v) => !v.vertical);
  const grilla = (items, clase) => (
    <div className={clase}>
      {items.map((v) => (
        <Video key={v.id} video={v} />
      ))}
    </div>
  );
  return (
    <div className="videos-bloque">
      {cortos.length > 0 && grilla(cortos, 'videos-cortos')}
      {comunes.length > 1 && opciones.videos === 'teclado' ? (
        <VideosTeclado lista={comunes} />
      ) : (
        comunes.length > 0 && grilla(comunes, `videos${comunes.length % 2 ? ' videos--impar' : ''}`)
      )}
    </div>
  );
}
