import { useState, useSyncExternalStore } from 'react';
import { artista } from '../data';
import { useEleccion } from '../opciones';
import { nombreNota } from './sonido';
import Teclado, { letraDe } from './Teclado';

// Piano de una octava que se toca con el teclado de la compu (también con el mouse). Es una sola octava porque
// las letras no alcanzan para más: A S D F G H J K son las blancas y W E T Y U, las negras, puestas igual que
// en un piano. En el celular no aparece: no tiene teclas, y ahí el inicio tiene que ser corto.
const COMPU = '(min-width: 901px) and (hover: hover) and (pointer: fine)';

const escuchar = (avisar) => {
  const medida = window.matchMedia(COMPU);
  medida.addEventListener('change', avisar);
  return () => medida.removeEventListener('change', avisar);
};
export const useCompu = () => useSyncExternalStore(escuchar, () => window.matchMedia(COMPU).matches);

export default function PianoPc({ titulo = 'Sentate al piano', className = '' }) {
  const { opciones } = useEleccion();
  const enCompu = useCompu();
  const [ultima, setUltima] = useState(null);
  if (!enCompu) return null;

  const nota = ultima && nombreNota(ultima).split(' ')[0];

  return (
    <section className={`piano-pc ${className}`.trim()} aria-label="Piano para tocar">
      <div className="piano-texto">
        <h2 className="piano-titulo">{titulo}</h2>
        <p className="piano-ayuda">
          Tocá con las letras de la compu. Las de la fila del medio son las teclas blancas; las de arriba, las negras.
          También suena con el mouse.
        </p>
      </div>

      <div className="piano-mueble">
        {/* El nombre en la tapa, donde los pianos llevan la marca. */}
        <p className="piano-marca" aria-hidden="true">
          {artista.nombre}
        </p>
        <Teclado
          desde={60}
          blancas={8}
          variante="piano"
          teclasPc
          rotulos={opciones.rotulos}
          enfocable={false}
          etiqueta="Piano de una octava, de do a do"
          className="piano-teclado"
          onTecla={(t) => setUltima(t.midi)}
        />
      </div>

      {/* La última nota, solo a la vista: leerla en voz alta taparía el sonido. */}
      <p className="piano-nota" aria-hidden="true">
        {nota ? (
          <>
            <span className="piano-nota-nombre">{nota}</span>
            <span className="piano-nota-letra">Tecla {letraDe(ultima - 60)}</span>
          </>
        ) : (
          <span className="piano-nota-letra">Empezá por la A</span>
        )}
      </p>
    </section>
  );
}
