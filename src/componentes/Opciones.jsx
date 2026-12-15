import { useState } from 'react';
import { grupos, inicial } from '../opciones';
import { enlace } from '../ruta';

// La botonera: abajo a la derecha. Sirve para que Esteban pruebe portadas, colores, letras y vistas.
// Cada grupo es una fila de radios (se recorre con el teclado); se ven como botones, muestras o «Aa».
function Opcion({ grupo, o, elegida, elegir }) {
  const estilo = o.fuente ? { fontFamily: o.fuente, fontWeight: o.peso || 400 } : undefined;
  return (
    <label className="opciones-opcion" title={o.nota}>
      <input type="radio" name={grupo.id} value={o.id} checked={elegida} onChange={() => elegir(grupo.id, o.id)} />
      {grupo.tipo === 'colores' && (
        <span className="opciones-muestra" aria-hidden="true">
          <span style={{ background: o.muestras[0] }} />
          <span style={{ background: o.muestras[1] }} />
        </span>
      )}
      {grupo.tipo === 'letras' && (
        <span className="opciones-aa" style={estilo} aria-hidden="true">
          Aa
        </span>
      )}
      <span className="opciones-nombre">{o.nombre}</span>
    </label>
  );
}

export default function Opciones({ opciones, elegir, reiniciar, sorpresa }) {
  const [abierto, setAbierto] = useState(() => new URLSearchParams(window.location.search).has('opciones'));
  const [copiado, setCopiado] = useState(false);

  const copiar = async () => {
    const texto = grupos
      .map((g) => `${g.nombre}: ${g.opciones.find((o) => o.id === opciones[g.id])?.nombre}`)
      .join('\n');
    try {
      await navigator.clipboard.writeText(`Elección para la web de Esteban de Bardeci\n${texto}`);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      setCopiado(false);
    }
  };

  const esInicial = grupos.every((g) => opciones[g.id] === inicial[g.id]);

  return (
    <div className={`opciones${abierto ? ' opciones--abierta' : ''}`}>
      {abierto && (
        <section className="opciones-panel" aria-label="Opciones de diseño">
          <header className="opciones-cabeza">
            <div>
              <p className="opciones-titulo">Opciones de diseño</p>
              <p className="opciones-ayuda">Probá combinaciones: quedan guardadas en este navegador.</p>
            </div>
            <button type="button" onClick={() => setAbierto(false)} aria-label="Cerrar opciones">
              ×
            </button>
          </header>

          <div className="opciones-cuerpo">
            {grupos.map((g, i) => {
              const elegida = g.opciones.find((o) => o.id === opciones[g.id]);
              const primeraDePiano = g.piano && !grupos[i - 1]?.piano;
              return (
                <div key={g.id} className="opciones-bloque">
                  {primeraDePiano && (
                    <div className="opciones-seccion">
                      <p className="opciones-seccion-titulo">Laboratorio de piano</p>
                      <p className="opciones-ayuda">
                        Ideas experimentales. El ícono con teclas y el menú con notas ya vienen prendidos. En el laboratorio se ven todas juntas.
                      </p>
                      <a className="opciones-laboratorio" href={enlace('laboratorio')}>
                        Abrir el laboratorio
                      </a>
                    </div>
                  )}
                <fieldset className="opciones-grupo">
                  <legend>{g.nombre}</legend>
                  {g.ver !== undefined && (
                    <a className="opciones-ver" href={enlace(g.ver)}>
                      Ver
                    </a>
                  )}
                  <div className={`opciones-lista opciones-lista--${g.tipo || 'botones'}`}>
                    {g.opciones.map((o) => (
                      <Opcion key={o.id} grupo={g} o={o} elegida={opciones[g.id] === o.id} elegir={elegir} />
                    ))}
                  </div>
                  <p className="opciones-nota">{elegida?.nota}</p>
                </fieldset>
                </div>
              );
            })}
          </div>

          <div className="opciones-acciones">
            <button type="button" onClick={sorpresa}>
              Al azar
            </button>
            <button type="button" onClick={copiar}>
              {copiado ? 'Copiada' : 'Copiar elección'}
            </button>
            <button type="button" onClick={reiniciar} disabled={esInicial}>
              Lo inicial
            </button>
          </div>
        </section>
      )}
      <button type="button" className="opciones-boton" onClick={() => setAbierto((a) => !a)} aria-expanded={abierto}>
        Opciones
      </button>
    </div>
  );
}
