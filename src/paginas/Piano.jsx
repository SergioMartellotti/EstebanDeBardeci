import Encabezado, { Titulo } from '../componentes/Encabezado';
import { Filas } from '../componentes/Programa';
import { Videos } from '../componentes/Video';
import { fotos, piano, videos } from '../data';
import { useEleccion } from '../opciones';
import PianoPc from '../piano/PianoPc';

export default function Piano() {
  const { opciones } = useEleccion();
  return (
    <>
      <Encabezado etiqueta="Piano" titulo="Al piano" bajada={piano.intro} foto={fotos.teatroVera} posicion="50% 45%" />

      {(opciones.piano === 'pagina' || opciones.piano === 'ambos') && (
        <div className="piano-lugar">
          <PianoPc />
        </div>
      )}

      <section className="seccion" aria-labelledby="osc-titulo">
        <div className="contenedor dos-columnas">
          <figure className="foto-vertical">
            <img src={fotos.teatroVera.src} alt={fotos.teatroVera.alt} loading="lazy" />
            <figcaption>Primer ensayo como pianista estable, diciembre de 2026.</figcaption>
          </figure>
          <div className="texto-largo">
            <Titulo etiqueta="Orquesta Sinfónica de Corrientes" id="osc-titulo">
              {piano.orquesta.titulo}
            </Titulo>
            {piano.orquesta.parrafos.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="seccion seccion--gris" aria-labelledby="camara-titulo">
        <div className="contenedor contenedor--angosto">
          <Titulo etiqueta="Lírica y cámara" id="camara-titulo" className="titulo--centrado">
            Con cantantes e instrumentistas
          </Titulo>
          <Filas filas={piano.colaboraciones} />
        </div>
      </section>

      <section className="seccion" aria-labelledby="goya-titulo">
        <div className="contenedor dos-columnas dos-columnas--invertidas">
          <figure className="foto-vertical">
            <img src={fotos.goya.src} alt={fotos.goya.alt} loading="lazy" />
            <figcaption>Feria del Libro de Goya, julio de 2026.</figcaption>
          </figure>
          <div className="texto-largo">
            <Titulo etiqueta="Feria del Libro de Goya" id="goya-titulo">
              Williams y Guastavino, con Anabela Montes
            </Titulo>
            <p>
              En la 8.ª Feria del Libro de Goya, Esteban y la soprano Anabela Montes dieron un concierto dedicado a Alberto
              Williams y Carlos Guastavino, dos compositores que unieron la música académica con la poesía argentina. La idea
              era darle identidad argentina a la música clásica y acercarla a un público que no suele ir al teatro.
            </p>
            <p>
              Se conocieron en persona la noche anterior: durante un mes ensayaron a la distancia, ella en Buenos Aires y él en
              Corrientes, intercambiando partituras. Ella lo definió como un trabajo de telepatía.
            </p>
          </div>
        </div>
      </section>

      <section className="seccion seccion--oscura" aria-labelledby="videos-piano">
        <div className="contenedor contenedor--videos">
          <Titulo etiqueta="Videos" id="videos-piano">
            Esteban al piano
          </Titulo>
          <Videos lista={videos.piano} />
        </div>
      </section>
    </>
  );
}
