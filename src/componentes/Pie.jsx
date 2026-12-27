import { artista, contacto, redes, secciones } from '../data';
import { useEleccion } from '../opciones';
import PianoPc from '../piano/PianoPc';
import TecladoPie from '../piano/TecladoPie';
import { enlace } from '../ruta';
import { Icono } from './Iconos';

export default function Pie() {
  const { opciones } = useEleccion();
  return (
    <footer className={`pie${opciones.pie === 'sin' ? '' : ` pie--${opciones.pie}`}`}>
      {opciones.pie === 'teclado' && <TecladoPie />}
      {opciones.pie === 'octava' && <PianoPc titulo="Una nota antes de irte" className="piano-pc--pie" />}
      <div className="pie-arriba">
        <div>
          <a className="pie-nombre" href={enlace()}>
            {artista.nombre}
          </a>
          <p className="pie-roles">{artista.roles.join(' · ')}</p>
          <p className="pie-lugar">{artista.lugar}</p>
        </div>
        <nav aria-label="Secciones (pie)">
          <ul className="pie-lista pie-lista--doble">
            {secciones.map((s) => (
              <li key={s.id}>
                <a href={enlace(s.id)}>{s.nombre}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <ul className="pie-lista pie-redes">
            {redes.map((r) => (
              <li key={r.id}>
                <a href={r.url} target="_blank" rel="noreferrer">
                  <Icono nombre={r.id} tamano={18} />
                  <span>{r.nombre}</span>
                </a>
              </li>
            ))}
          </ul>
          {contacto.correo && (
            <a className="pie-correo" href={`mailto:${contacto.correo}`}>
              {contacto.correo}
            </a>
          )}
        </div>
      </div>
      <p className="pie-abajo">© {new Date().getFullYear()} {artista.nombre}. Fotos del estreno: Machado Zikala.</p>
    </footer>
  );
}
