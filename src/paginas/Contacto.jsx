import { useState } from 'react';
import Encabezado from '../componentes/Encabezado';
import { Icono } from '../componentes/Iconos';
import { artista, contacto, fotos, redes } from '../data';

const motivos = [
  { id: 'conciertos', nombre: 'Conciertos y contrataciones' },
  { id: 'clases', nombre: 'Clases de piano' },
  { id: 'composicion', nombre: 'Composición y encargos' },
  { id: 'glosa', nombre: 'GLOSA PIANO' },
  { id: 'otro', nombre: 'Otro' },
];

export default function Contacto({ motivo }) {
  const [estado, setEstado] = useState('');

  const enviar = (e) => {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    const tema = motivos.find((m) => m.id === datos.get('motivo'))?.nombre ?? 'Consulta';
    const cuerpo = `${datos.get('mensaje')}\n\n${datos.get('nombre')}\n${datos.get('correo')}`;
    if (!contacto.correo) {
      setEstado('falta-correo');
      return;
    }
    window.location.href = `mailto:${contacto.correo}?subject=${encodeURIComponent(`${tema}, desde la web`)}&body=${encodeURIComponent(cuerpo)}`;
    setEstado('enviado');
  };

  return (
    <>
      <Encabezado
        etiqueta="Contacto"
        titulo="Escribile a Esteban"
        bajada="Para conciertos, clases, encargos de composición o consultas sobre el canal."
        foto={fotos.retrato}
        posicion="50% 28%"
      />

      <section className="seccion" aria-label="Formulario y redes">
        <div className="contenedor contacto">
          <form className="formulario" onSubmit={enviar}>
            <label>
              <span>Nombre</span>
              <input name="nombre" autoComplete="name" required />
            </label>
            <label>
              <span>Correo</span>
              <input name="correo" type="email" autoComplete="email" required />
            </label>
            <label>
              <span>Motivo</span>
              <select name="motivo" defaultValue={motivos.some((m) => m.id === motivo) ? motivo : 'conciertos'}>
                {motivos.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.nombre}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>Mensaje</span>
              <textarea name="mensaje" rows="6" required />
            </label>
            <button type="submit" className="boton boton--lleno">
              Enviar
            </button>
            <p className="formulario-estado" role="status">
              {estado === 'falta-correo' &&
                'Todavía falta cargar el correo de Esteban, así que el formulario no envía nada. Mientras tanto, escribile por Instagram.'}
              {estado === 'enviado' && 'Se abrió tu programa de correo con el mensaje listo para enviar.'}
            </p>
          </form>

          <aside className="contacto-redes">
            <p className="etiqueta">Redes</p>
            <ul>
              {redes.map((r) => (
                <li key={r.id}>
                  <a href={r.url} target="_blank" rel="noreferrer">
                    <Icono nombre={r.id} />
                    <span>
                      <strong>{r.nombre}</strong>
                      <span>{r.usuario}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a className="boton" href={contacto.instagram} target="_blank" rel="noreferrer">
              Mensaje por Instagram
            </a>
            <p className="contacto-lugar">{artista.lugar}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
