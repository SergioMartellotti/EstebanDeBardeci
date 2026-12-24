import Encabezado, { Titulo } from '../componentes/Encabezado';
import { Filas } from '../componentes/Programa';
import { Videos } from '../componentes/Video';
import { biografia, direccion, fotos, videos } from '../data';

export default function Direccion() {
  return (
    <>
      <Encabezado etiqueta="Dirección" titulo="Al frente de la orquesta" bajada={direccion.intro} foto={fotos.dirigiendo} posicion="50% 24%" />

      <section className="seccion" aria-labelledby="virasoro-titulo">
        <div className="contenedor">
          <figure className="foto-ancha">
            <img src={fotos.virasoro.src} alt={fotos.virasoro.alt} loading="lazy" />
            <figcaption>Último ensayo del año, noviembre de 2026.</figcaption>
          </figure>
          <div className="texto-largo texto-largo--centrado">
            <Titulo etiqueta="Instituto Superior de Música Prof. Carmelo H. De Biasi" id="virasoro-titulo">
              {direccion.virasoro.titulo}
            </Titulo>
            {direccion.virasoro.parrafos.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="cita" aria-label="Cita">
        <blockquote>
          <p>«{biografia.cita.texto}»</p>
          <footer>{biografia.cita.fuente}</footer>
        </blockquote>
      </section>

      <section className="seccion" aria-labelledby="trayectoria-titulo">
        <div className="contenedor dos-columnas">
          <figure className="foto-vertical">
            <img src={fotos.dirigiendo.src} alt={fotos.dirigiendo.alt} loading="lazy" />
            <figcaption>Beethoven, Sinfonía n.º 7. Orquesta Sinfónica de Corrientes, 2023.</figcaption>
          </figure>
          <div className="texto-largo">
            <Titulo etiqueta="Trayectoria" id="trayectoria-titulo">
              Orquestas y producciones
            </Titulo>
            <Filas filas={direccion.trayectoria} className="filas--apiladas" />
          </div>
        </div>
      </section>

      <section className="seccion seccion--oscura" aria-labelledby="videos-direccion">
        <div className="contenedor contenedor--videos">
          <Titulo etiqueta="Videos" id="videos-direccion">
            Esteban dirigiendo
          </Titulo>
          <Videos lista={videos.direccion} />
        </div>
      </section>
    </>
  );
}
