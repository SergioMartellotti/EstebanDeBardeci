import Encabezado, { Titulo } from '../componentes/Encabezado';
import { Videos } from '../componentes/Video';
import { glosa, videos } from '../data';

const bloques = [
  {
    id: 'acompanamientos',
    etiqueta: 'Para cantar',
    titulo: 'Acompañamientos de piano',
    texto:
      'Esteban graba solo la parte de piano de arias y canciones, con la partitura y la letra en pantalla, para que cada cantante pueda estudiar o cantar la obra completa con un acompañamiento de verdad.',
    lista: videos.acompanamientos,
  },
  // Los videos de Esteban tocando y dirigiendo van en sus pestañas (Piano y Dirección), no acá.
  {
    id: 'opera',
    etiqueta: 'Para escuchar mejor',
    titulo: 'La ópera, contada',
    texto: 'Videos donde Esteban analiza grandes voces y cuenta historias de la ópera: cómo nació el do de pecho, por qué Rossini terminó con la improvisación vocal y cómo cambia un aria según quién la canta.',
    lista: videos.opera,
  },
];

export default function GlosaPiano() {
  return (
    <>
      <Encabezado etiqueta="Canal de YouTube" titulo="GLOSA PIANO" bajada={glosa.texto}>
        <ul className="cifras cifras--claras">
          {glosa.cifras.map((c) => (
            <li key={c.texto}>
              <span className="cifra-numero">{c.numero}</span>
              <span className="cifra-texto">{c.texto}</span>
            </li>
          ))}
        </ul>
        <div className="botones">
          <a className="boton boton--claro" href={glosa.suscribirse} target="_blank" rel="noreferrer">
            Suscribirse al canal
          </a>
          <a className="boton boton--claro boton--sin-borde" href={glosa.url} target="_blank" rel="noreferrer">
            Ir a YouTube
          </a>
        </div>
      </Encabezado>

      {bloques.map((b, i) => (
        <section key={b.id} className={`seccion${i % 2 ? ' seccion--gris' : ''}`} aria-labelledby={`glosa-${b.id}`}>
          <div className="contenedor contenedor--videos">
            <div className="glosa-cabeza">
              <Titulo etiqueta={b.etiqueta} id={`glosa-${b.id}`}>
                {b.titulo}
              </Titulo>
              {b.texto && <p className="glosa-texto">{b.texto}</p>}
            </div>
            <Videos lista={b.lista} />
          </div>
        </section>
      ))}

      <section className="aviso-clases" aria-labelledby="apoyo-titulo">
        <div className="contenedor aviso-clases-dentro">
          <div>
            <p className="etiqueta etiqueta--clara">Apoyar el canal</p>
            <h2 id="apoyo-titulo" className="aviso-clases-titulo">
              Los acompañamientos son gratuitos. Si te sirven, podés colaborar.
            </h2>
          </div>
          <div className="botones">
            <a className="boton boton--claro" href={glosa.cafecito} target="_blank" rel="noreferrer">
              Cafecito (Argentina)
            </a>
            <a className="boton boton--claro" href={glosa.paypal} target="_blank" rel="noreferrer">
              PayPal
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
