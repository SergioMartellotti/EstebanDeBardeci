import Encabezado from '../componentes/Encabezado';
import { Concierto } from '../componentes/Programa';
import { conciertos, fotos, redes } from '../data';

// Agrupa los conciertos por año, como un programa de temporada.
function porAnio(lista) {
  return lista.reduce((grupos, c) => {
    const anio = c.fecha.slice(-4);
    (grupos[anio] ||= []).push(c);
    return grupos;
  }, {});
}

export default function Agenda() {
  const proximos = conciertos.filter((c) => c.proximo);
  const pasados = porAnio(conciertos.filter((c) => !c.proximo));
  const instagram = redes.find((r) => r.id === 'instagram');

  return (
    <>
      <Encabezado
        etiqueta="Agenda"
        titulo="Conciertos"
        bajada="Recitales, conciertos con orquesta y estrenos. Las fechas nuevas se anuncian primero en Instagram."
        foto={fotos.coroNacional}
        posicion="50% 62%"
      />

      <section className="seccion seccion--gris agenda" aria-labelledby="proximos-titulo">
        <div className="contenedor contenedor--angosto">
          <h2 id="proximos-titulo" className="programa-anio">
            Próximos
          </h2>
          {proximos.length ? (
            <div className="programa">
              {proximos.map((c) => (
                <Concierto key={`${c.fecha}-${c.titulo}`} c={c} />
              ))}
            </div>
          ) : (
            <p className="programa-vacio">
              Pronto habrá nuevas fechas. Mientras tanto, seguilo en{' '}
              <a href={instagram.url} target="_blank" rel="noreferrer">
                Instagram
              </a>
              .
            </p>
          )}

          {Object.entries(pasados)
            .sort(([a], [b]) => b - a)
            .map(([anio, lista]) => (
              <div key={anio} className="programa-grupo">
                <h2 className="programa-anio">{anio}</h2>
                <div className="programa">
                  {lista.map((c) => (
                    <Concierto key={`${c.fecha}-${c.titulo}`} c={c} />
                  ))}
                </div>
              </div>
            ))}
        </div>
      </section>
    </>
  );
}
