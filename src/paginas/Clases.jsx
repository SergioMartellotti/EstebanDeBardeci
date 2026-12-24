import Encabezado, { Titulo } from '../componentes/Encabezado';
import { clases, fotos } from '../data';
import { enlace } from '../ruta';

export default function Clases() {
  return (
    <>
      <Encabezado etiqueta="Clases" titulo="Clases de piano" bajada={clases.intro} foto={fotos.teatroVera} posicion="50% 78%">
        <div className="botones">
          <a className="boton boton--claro" href={enlace('contacto/clases')}>
            Consultar por clases
          </a>
        </div>
      </Encabezado>

      <section className="seccion" aria-labelledby="modalidades-titulo">
        <div className="contenedor">
          <Titulo etiqueta="Modalidades" id="modalidades-titulo">
            Presenciales o a distancia
          </Titulo>
          <ul className="modalidades">
            {clases.modalidades.map((m, i) => (
              <li key={m.titulo}>
                <span className="modalidad-numero">{String(i + 1).padStart(2, '0')}</span>
                <h3>{m.titulo}</h3>
                <p>{m.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bio-breve bio-breve--invertida" aria-labelledby="profe-titulo">
        <div className="bio-breve-texto">
          <Titulo etiqueta="Con quién" id="profe-titulo">
            Un pianista que acompaña
          </Titulo>
          <p>
            Esteban es pianista estable de la Orquesta Sinfónica de Corrientes, licenciado en Composición y en Dirección
            Orquestal, y lleva años acompañando cantantes. {clases.experiencia}
          </p>
          <p>
            Contale qué querés aprender y en qué nivel estás, y te responde con días, horarios y modalidad.
          </p>
          <a className="boton" href={enlace('contacto/clases')}>
            Escribirle
          </a>
        </div>
        <div className="bio-breve-foto">
          <img src={fotos.teatroVera.src} alt={fotos.teatroVera.alt} loading="lazy" />
        </div>
      </section>
    </>
  );
}
