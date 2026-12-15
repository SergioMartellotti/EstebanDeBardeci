// Listas con forma de programa de mano (formación, reconocimientos, trayectoria): un texto a la
// izquierda, puntos que llenan el renglón y el detalle a la derecha.

export function Filas({ filas, className = '' }) {
  return (
    <dl className={`filas ${className}`}>
      {filas.map((f) => (
        <div className="fila" key={`${f.izq}-${f.der}`}>
          <dt>
            <span>{f.izq}</span>
            <span className="puntos" aria-hidden="true" />
          </dt>
          <dd>{f.der}</dd>
        </div>
      ))}
    </dl>
  );
}

// Una fecha de la agenda, como calendario: a la izquierda el día grande, el mes y la hora;
// a la derecha qué es, quiénes tocan, dónde y qué se toca. Si la fecha no tiene día («Nov 2026»),
// va grande el mes.
export function Concierto({ c }) {
  const [grande, ...resto] = c.fecha.split(' ');
  return (
    <article className="concierto">
      <p className="concierto-cuando">
        <span className="concierto-numero">{grande}</span>
        <span className="concierto-mes">{resto.join(' ')}</span>
        {c.hora && <span className="concierto-hora">{c.hora}</span>}
      </p>
      <div className="concierto-cuerpo">
        <h3 className="concierto-titulo">{c.titulo}</h3>
        <p className="concierto-elenco">{c.elenco}</p>
        <p className="concierto-lugar">{c.lugar}</p>
        {c.programa.map((p) => (
          <p className="concierto-obra" key={p}>
            {p}
          </p>
        ))}
        {c.nota && <p className="concierto-nota">{c.nota}</p>}
      </div>
    </article>
  );
}
