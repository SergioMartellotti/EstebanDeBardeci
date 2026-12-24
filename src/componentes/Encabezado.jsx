import { useEleccion } from '../opciones';

// Cómo empieza cada página interna (etiqueta, título y bajada). En la botonera se elige entre la franja de
// color, una foto del tema detrás (`foto`, con `posicion` para elegir qué parte se ve) o sin franja.
export default function Encabezado({ etiqueta, titulo, bajada, foto, posicion = '50% 40%', children }) {
  const { opciones } = useEleccion();
  const conFoto = foto && opciones.encabezado === 'foto';
  return (
    <section className={`encabezado${conFoto ? ' encabezado--foto' : ''}`}>
      {/* De fondo, detrás del título: la foto ya está descripta donde aparece entera. */}
      {conFoto && <img className="encabezado-foto" src={foto.src} alt="" style={{ objectPosition: posicion }} />}
      <div className="encabezado-texto">
        <p className="etiqueta etiqueta--clara">{etiqueta}</p>
        <h1 className="encabezado-titulo">{titulo}</h1>
        {bajada && <p className="encabezado-bajada">{bajada}</p>}
        {children}
      </div>
    </section>
  );
}

// Etiqueta chica en mayúsculas + título grande, como «BIOGRAPHY / MITSUKO UCHIDA».
export function Titulo({ etiqueta, children, id, nivel = 2, className = '' }) {
  const H = `h${nivel}`;
  return (
    <div className={`titulo ${className}`}>
      {etiqueta && <p className="etiqueta">{etiqueta}</p>}
      <H id={id} className="titulo-texto">
        {children}
      </H>
    </div>
  );
}
