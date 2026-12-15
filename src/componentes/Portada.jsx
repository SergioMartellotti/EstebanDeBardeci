import { artista, fotos, redes } from '../data';
import { enlace } from '../ruta';
import { Icono } from './Iconos';

function Redes() {
  return (
    <ul className="portada-redes" aria-label="Redes">
      {redes.map((r) => (
        <li key={r.id}>
          <a href={r.url} target="_blank" rel="noreferrer" aria-label={r.nombre}>
            <Icono nombre={r.id} />
          </a>
        </li>
      ))}
    </ul>
  );
}

// Tres portadas para elegir desde la botonera. Las tres usan el mismo retrato.

// 1. Cartel (Lang Lang): retrato a la izquierda y un afiche tipográfico a la derecha.
function Cartel() {
  const lineas = [
    { palabra: 'Pianista', detalle: 'Orquesta Sinfónica de Corrientes' },
    { palabra: 'Director', detalle: 'Capacitación Instrumental, Virasoro' },
    { palabra: 'Compositor', detalle: 'Premio ANBA–FNA 2026' },
  ];
  return (
    <section className="portada portada--cartel" aria-label="Portada">
      <div className="cartel-foto">
        <img src={fotos.retrato.src} alt={fotos.retrato.alt} fetchPriority="high" />
      </div>
      <div className="cartel-afiche">
        <p className="cartel-lugar">{artista.lugar}</p>
        <h1 className="cartel-titulo">
          <span className="visualmente-oculto">{artista.nombre}: </span>
          {lineas.map((l, i) => (
            <span className={`cartel-linea cartel-linea--${i + 1}`} key={l.palabra}>
              <span className="cartel-palabra">{l.palabra}</span>
              <span className="cartel-detalle">{l.detalle}</span>
            </span>
          ))}
        </h1>
        <Redes />
        <a className="boton boton--claro" href={enlace('biografia')}>
          Conocé su trayectoria
        </a>
      </div>
    </section>
  );
}

// 2. Tarjeta (Igor Levit): foto a todo el ancho y una tarjeta blanca cuadrada con el nombre.
function Tarjeta() {
  return (
    <section className="portada portada--tarjeta" aria-label="Portada">
      <img className="portada-fondo" src={fotos.retrato.src} alt={fotos.retrato.alt} fetchPriority="high" />
      <div className="tarjeta">
        <h1 className="tarjeta-nombre">{artista.nombre}</h1>
        <p className="tarjeta-roles">
          {artista.roles.map((r) => (
            <span key={r}>{r}.</span>
          ))}
        </p>
      </div>
    </section>
  );
}

// 3. Retrato (Mitsuko Uchida): foto a todo el ancho y el nombre grande encima.
function Retrato() {
  return (
    <section className="portada portada--retrato" aria-label="Portada">
      <img className="portada-fondo" src={fotos.retrato.src} alt={fotos.retrato.alt} fetchPriority="high" />
      <div className="retrato-texto">
        <h1 className="retrato-nombre">{artista.nombre}</h1>
        <p className="retrato-roles">{artista.roles.join(' · ')}</p>
        <Redes />
      </div>
    </section>
  );
}

export default function Portada({ variante }) {
  if (variante === 'tarjeta') return <Tarjeta />;
  if (variante === 'retrato') return <Retrato />;
  return <Cartel />;
}
