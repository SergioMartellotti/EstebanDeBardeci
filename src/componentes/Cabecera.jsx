import { useEffect, useState } from 'react';
import { artista, secciones } from '../data';
import { useEleccion } from '../opciones';
import FranjaTeclado from '../piano/FranjaTeclado';
import Teclado from '../piano/Teclado';
import { tocar } from '../piano/sonido';
import { enlace } from '../ruta';

// Menú con notas (experimental): las ocho secciones son la escala de do, de do 4 a do 5.
const ESCALA = [60, 62, 64, 65, 67, 69, 71, 72];

// Menú arriba, centrado, como en la portada de Lang Lang: el nombre en una línea y las secciones debajo.
// Arriba de todo es transparente (va sobre la foto o sobre la franja de color); al bajar se vuelve sólido.
export default function Cabecera({ actual, sobreFoto }) {
  const { opciones } = useEleccion();
  const [bajo, setBajo] = useState(false);
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    const medir = () => setBajo(window.scrollY > 40);
    medir();
    window.addEventListener('scroll', medir, { passive: true });
    return () => window.removeEventListener('scroll', medir);
  }, []);

  // Al cambiar de página se cierra el menú del celular.
  useEffect(() => setAbierto(false), [actual]);

  useEffect(() => {
    document.body.classList.toggle('sin-scroll', abierto);
    if (!abierto) return undefined;
    const cerrar = (e) => e.key === 'Escape' && setAbierto(false);
    window.addEventListener('keydown', cerrar);
    return () => window.removeEventListener('keydown', cerrar);
  }, [abierto]);

  return (
    <header className={`cabecera${bajo || !sobreFoto ? ' cabecera--solida' : ''}${abierto ? ' cabecera--abierta' : ''}`}>
      <a
        className="saltar"
        href="#contenido"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('contenido')?.focus();
        }}
      >
        Ir al contenido
      </a>
      <a className="cabecera-nombre" href={enlace()}>
        {artista.nombre}
      </a>
      <button
        type="button"
        className="cabecera-boton"
        aria-expanded={abierto}
        aria-controls="menu-principal"
        onClick={() => setAbierto((a) => !a)}
      >
        {abierto ? 'Cerrar' : 'Menú'}
      </button>
      <nav id="menu-principal" className="cabecera-menu" aria-label="Secciones">
        <ul>
          {secciones.map((s, i) => (
            <li key={s.id}>
              <a
                href={enlace(s.id)}
                aria-current={actual === s.id ? 'page' : undefined}
                onClick={opciones.notas === 'escala' ? () => tocar(ESCALA[i] ?? 72, 0.6) : undefined}
              >
                {s.nombre}
              </a>
            </li>
          ))}
        </ul>
        {/* Tecladito de una octava (experimental), para hacer sonar deslizando. */}
        {opciones.octava === 'octava' && (
          <div className="cabecera-octava">
            <Teclado desde={60} blancas={8} variante="tema" enfocable={false} etiqueta="Tecladito de una octava" />
          </div>
        )}
      </nav>
      {opciones.cabecera !== 'lisa' && (
        <FranjaTeclado className="cabecera-franja" ancho={13} progreso={opciones.cabecera === 'progreso'} />
      )}
    </header>
  );
}
