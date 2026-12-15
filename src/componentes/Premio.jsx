import { premio } from '../data';
import { enlace } from '../ruta';

// El cartel del premio, en un recuadro de color como el anuncio del premio Léonie Sonning en la web de
// Mitsuko Uchida: título en mayúsculas, un párrafo y un botón con borde.
export default function Premio() {
  return (
    <section className="premio-franja" aria-labelledby="premio-titulo">
      <div className="premio">
        <h2 id="premio-titulo" className="premio-titulo">
          {premio.titulo}
        </h2>
        <p className="premio-texto">{premio.texto}</p>
        <a className="boton boton--claro" href={enlace('composicion')}>
          Leer más
        </a>
      </div>
    </section>
  );
}
