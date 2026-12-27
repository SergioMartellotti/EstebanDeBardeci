import Encabezado, { Titulo } from '../componentes/Encabezado';
import { Concierto } from '../componentes/Programa';
import { composicion, conciertos, fotosEstreno, premio } from '../data';

export default function Composicion() {
  const estrenos = conciertos.filter((c) => composicion.estrenos.includes(c.fecha)).reverse();

  return (
    <>
      <Encabezado
        etiqueta={'Composición · Premio ANBA–\u2060FNA 2026'}
        titulo={`«${premio.obra}»`}
        bajada={premio.texto}
        foto={fotosEstreno[1]}
        alLado
      />

      <section className="seccion" aria-labelledby="obra-titulo">
        <div className="contenedor obra">
          <div className="texto-largo">
            <Titulo etiqueta="Sobre la obra" id="obra-titulo">
              Del río, su gente
            </Titulo>
            {composicion.sobreLaObra.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <blockquote className="cita-jurado">
            <p>«{premio.cita}»</p>
            <footer>El jurado del concurso</footer>
          </blockquote>
        </div>
      </section>

      {/* Como en el rediseño: el título a la izquierda y las dos fechas a la derecha, con todo el detalle. */}
      <section className="seccion seccion--gris" aria-labelledby="estreno-titulo">
        <div className="contenedor estreno">
          <Titulo etiqueta="Coro Nacional de Música Argentina" id="estreno-titulo">
            Estreno
          </Titulo>
          <div className="programa">
            {estrenos.map((c) => (
              <Concierto key={c.fecha} c={c} />
            ))}
          </div>
        </div>
      </section>

      <section className="seccion" aria-labelledby="galeria-titulo">
        <div className="contenedor">
          <Titulo etiqueta="26 de noviembre de 2026" id="galeria-titulo">
            En Radio Nacional
          </Titulo>
          <ul className="galeria">
            {fotosEstreno.map((f) => (
              <li key={f.src}>
                <img src={f.src} alt={f.alt} loading="lazy" />
              </li>
            ))}
          </ul>
          <p className="credito">{composicion.creditoFotos}</p>
        </div>
      </section>
    </>
  );
}
