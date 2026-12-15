import { Titulo } from '../componentes/Encabezado';
import { Filas } from '../componentes/Programa';
import { artista, biografia, formacion, fotos, reconocimientos } from '../data';

// Como la biografía de Mitsuko Uchida: etiqueta, nombre grande, una línea destacada y el texto;
// al costado, el retrato en blanco y negro con un bloque oscuro corrido detrás.
export default function Biografia() {
  return (
    <>
      <section className="bio" aria-labelledby="bio-nombre">
        <div className="bio-texto">
          <Titulo etiqueta="Biografía" id="bio-nombre" nivel={1}>
            {artista.nombre}
          </Titulo>
          <p className="bio-destacado">{biografia.destacado}</p>
          {biografia.parrafos.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <figure className="bio-foto">
          <div className="bio-foto-marco">
            <img src={fotos.retrato.src} alt={fotos.retrato.alt} />
          </div>
        </figure>
      </section>

      <figure className="banda-foto banda-foto--coro banda-foto--aislada">
        <img src={fotos.coroNacional.src} alt={fotos.coroNacional.alt} loading="lazy" />
        <figcaption>«Laurentino, la alquimia misteriosa» · Coro Nacional de Música Argentina, 2026</figcaption>
      </figure>

      <section className="seccion seccion--gris" aria-labelledby="formacion-titulo">
        <div className="contenedor contenedor--angosto">
          <Titulo etiqueta="Estudios" id="formacion-titulo" className="titulo--centrado">
            Formación
          </Titulo>
          {formacion.map((f) => (
            <div key={f.titulo} className="bloque-filas">
              <h3 className="filas-titulo">{f.titulo}</h3>
              <Filas filas={f.filas} />
            </div>
          ))}
          <div className="bloque-filas">
            <h3 className="filas-titulo">Reconocimientos</h3>
            <Filas filas={reconocimientos} />
          </div>
        </div>
      </section>
    </>
  );
}
