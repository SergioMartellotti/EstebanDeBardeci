import { useEffect, useRef, useState } from 'react';
import { fotos } from '../data';
import { enlaceEleccion, esEstilo, estilos, grupos, inicial, pestanas } from '../opciones';
import { useCompu } from '../piano/PianoPc';
import { enlace } from '../ruta';
import VistaOpcion from './VistaOpcion';

// La botonera: abajo a la derecha. Sirve para que Esteban pruebe portadas, colores, letras y vistas.
// Los grupos se reparten en pestañas. Cada grupo es una fila de radios (se recorre con las flechas) que se
// ven según su tipo: colores, una palabra en esa letra, el retrato con ese efecto, un esquema o un botón.

const letra = (o) => ({ fontFamily: o.fuente, fontWeight: o.peso || 400 });

function Muestra({ grupo, o }) {
  if (grupo.tipo === 'colores') {
    return (
      <span className="opciones-muestra" aria-hidden="true">
        <span style={{ background: o.muestras[0] }} />
        <span style={{ background: o.muestras[1] }} />
      </span>
    );
  }
  if (grupo.tipo === 'letras') {
    return (
      <span className="opciones-palabra" style={letra(o)} aria-hidden="true">
        Esteban
      </span>
    );
  }
  if (grupo.tipo === 'fotos') {
    return <img className={`opciones-foto opciones-foto--${o.id}`} src={fotos.retrato.src} alt="" />;
  }
  return grupo.tipo === 'dibujo' ? <VistaOpcion clave={`${grupo.id}-${o.id}`} /> : null;
}

// «Ver» abre la página donde se nota el cambio y, si está más abajo, baja hasta ahí. La espera es para que
// la página nueva ya esté dibujada.
const bajarHasta = (selector) =>
  selector && setTimeout(() => document.querySelector(selector)?.scrollIntoView(), 120);

function Grupo({ grupo, opciones, elegir }) {
  const elegida = grupo.opciones.find((o) => o.id === opciones[grupo.id]);
  const ver = typeof grupo.ver === 'function' ? grupo.ver(opciones) : grupo.ver;
  const enCompu = useCompu();
  // Desde el celular se puede elegir igual, pero acá no hay nada para ver.
  const noSeVe = grupo.soloCompu && !enCompu;
  return (
    <fieldset className="opciones-grupo">
      <legend>{grupo.nombre}</legend>
      {ver !== undefined && !noSeVe && (
        <a
          className="opciones-ver"
          href={enlace(ver)}
          onClick={() => bajarHasta(grupo.donde)}
          aria-label={`Ver ${grupo.nombre.toLowerCase()} en el sitio`}
        >
          Ver
        </a>
      )}
      <div className={`opciones-lista opciones-lista--${grupo.tipo || 'botones'}`}>
        {grupo.opciones.map((o) => (
          <label key={o.id} className="opciones-opcion" title={o.nota}>
            <input
              type="radio"
              name={grupo.id}
              value={o.id}
              checked={elegida.id === o.id}
              onChange={() => elegir(grupo.id, o.id)}
            />
            <Muestra grupo={grupo} o={o} />
            <span className="opciones-nombre">{o.nombre}</span>
          </label>
        ))}
      </div>
      <p className="opciones-nota">{elegida.nota}</p>
      {noSeVe && <p className="opciones-nota">En esta pantalla no se ve: probalo en una compu</p>}
    </fieldset>
  );
}

// Una combinación armada, en miniatura: su color, su letra de títulos y su fondo.
function Estilo({ estilo, puesto, aplicar }) {
  const valor = (id) => {
    const elegido = estilo.valores[id] ?? inicial[id];
    return grupos.find((g) => g.id === id).opciones.find((o) => o.id === elegido);
  };
  const [panel, acento] = valor('paleta').muestras;
  const fondo = { blanco: '#ffffff', crema: '#fbf7ef', noche: '#0f0f10' }[valor('fondo').id];
  return (
    <button type="button" className="estilo" aria-pressed={puesto} onClick={() => aplicar(estilo)}>
      <span
        className="estilo-vista"
        style={{ '--estilo-panel': panel, '--estilo-fondo': fondo, color: acento, ...letra(valor('titulos')) }}
        aria-hidden="true"
      >
        Esteban
        <span className="estilo-fondo">
          <span style={{ background: acento }} />
          <span style={{ background: valor('fondo').id === 'noche' ? '#f2efe9' : panel }} />
        </span>
      </span>
      <span className="opciones-nombre">{estilo.nombre}</span>
      <span className="estilo-nota">{estilo.nota}</span>
    </button>
  );
}

export default function Opciones({ opciones, elegir, aplicarEstilo, reiniciar, sorpresa, deshacer, hayAntes }) {
  const [abierto, setAbierto] = useState(() => new URLSearchParams(window.location.search).has('opciones'));
  const [pestana, setPestana] = useState('estilos');
  const [copiado, setCopiado] = useState(false);
  const boton = useRef(null);
  const cuerpo = useRef(null);

  // Escape cierra, y el foco vuelve al botón que lo abrió.
  useEffect(() => {
    if (!abierto) return undefined;
    const tecla = (e) => {
      if (e.key !== 'Escape') return;
      setAbierto(false);
      boton.current?.focus();
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [abierto]);

  const irA = (id) => {
    setPestana(id);
    cuerpo.current?.scrollTo({ top: 0 });
    // En el celular no entran todas: la elegida se corre al medio de la tira para verse entera.
    const elegida = document.getElementById(`pestana-${id}`);
    const tira = elegida.parentElement;
    tira.scrollTo({ left: elegida.offsetLeft - tira.offsetLeft - (tira.clientWidth - elegida.offsetWidth) / 2 });
  };

  // Con las flechas se pasa de una pestaña a otra.
  const conFlechas = (e) => {
    const ultima = pestanas.length - 1;
    const i = pestanas.findIndex((p) => p.id === pestana);
    const destino = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: ultima }[e.key];
    if (destino === undefined) return;
    e.preventDefault();
    // Después de la última pestaña vuelve la primera, y al revés.
    const siguiente = pestanas[(destino + pestanas.length) % pestanas.length].id;
    irA(siguiente);
    document.getElementById(`pestana-${siguiente}`).focus({ preventScroll: true });
  };

  const copiar = async () => {
    const cambios = grupos
      .filter((g) => opciones[g.id] !== inicial[g.id])
      .map((g) => `${g.nombre}: ${g.opciones.find((o) => o.id === opciones[g.id]).nombre}`);
    const texto = [
      'Elección para la web de Esteban de Bardeci',
      ...(cambios.length ? cambios : ['El diseño de entrada, sin cambios']),
      '',
      `Para verla: ${enlaceEleccion(opciones)}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      // Algunos navegadores (los de adentro de Instagram o Facebook) no dejan copiar: se muestra para copiarlo a mano.
      window.prompt('Copiá tu elección:', texto.replaceAll('\n', ' · ').replace(' ·  · ', ' · '));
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
              <p className="opciones-ayuda">Probá tranquilo: se guarda solo en este navegador.</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setAbierto(false);
                boton.current?.focus();
              }}
              aria-label="Cerrar opciones"
            >
              ×
            </button>
          </header>

          <div className="opciones-pestanas" role="tablist" aria-label="Grupos de opciones" onKeyDown={conFlechas}>
            {pestanas.map((p) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                id={`pestana-${p.id}`}
                aria-selected={pestana === p.id}
                aria-controls="opciones-cuerpo"
                tabIndex={pestana === p.id ? 0 : -1}
                onClick={() => irA(p.id)}
              >
                {p.nombre}
              </button>
            ))}
          </div>

          <div
            ref={cuerpo}
            id="opciones-cuerpo"
            className="opciones-cuerpo"
            role="tabpanel"
            aria-labelledby={`pestana-${pestana}`}
          >
            {pestana === 'estilos' && (
              <>
                <p className="opciones-intro">
                  Combinaciones armadas para empezar. Elegí una y después cambiale lo que quieras en las otras pestañas.
                </p>
                <div className="estilos">
                  {estilos.map((e) => (
                    <Estilo key={e.id} estilo={e} puesto={esEstilo(e, opciones)} aplicar={aplicarEstilo} />
                  ))}
                </div>
              </>
            )}
            {pestana === 'piano' && (
              <p className="opciones-intro">
                Ideas con teclas, para prender o apagar.{' '}
                <a href={enlace('laboratorio')}>En el laboratorio se ven todas juntas</a>.
              </p>
            )}
            {grupos
              .filter((g) => g.pestana === pestana)
              .map((g) => (
                <Grupo key={g.id} grupo={g} opciones={opciones} elegir={elegir} />
              ))}
          </div>

          <div className="opciones-acciones">
            <button type="button" onClick={deshacer} disabled={!hayAntes}>
              Deshacer
            </button>
            <button type="button" onClick={sorpresa}>
              Al azar
            </button>
            <button type="button" onClick={reiniciar} disabled={esInicial}>
              Lo inicial
            </button>
            <button type="button" className="opciones-copiar" onClick={copiar}>
              <span aria-live="polite">{copiado ? 'Copiada' : 'Copiar elección'}</span>
            </button>
          </div>
        </section>
      )}
      <button
        ref={boton}
        type="button"
        className="opciones-boton"
        onClick={() => setAbierto((a) => !a)}
        aria-expanded={abierto}
      >
        Opciones
      </button>
    </div>
  );
}
