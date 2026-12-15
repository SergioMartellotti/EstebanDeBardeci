// La franja de color con la que empieza cada página interna (etiqueta, título y bajada).
export default function Encabezado({ etiqueta, titulo, bajada, children }) {
  return (
    <section className="encabezado">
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
