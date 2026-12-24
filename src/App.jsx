import { useEffect, useRef } from 'react';
import Cabecera from './componentes/Cabecera';
import FiltroDuotono from './componentes/FiltroDuotono';
import Opciones from './componentes/Opciones';
import Pie from './componentes/Pie';
import { artista, secciones } from './data';
import { MOSTRAR_OPCIONES, OpcionesContexto, useOpciones } from './opciones';
import Agenda from './paginas/Agenda';
import Biografia from './paginas/Biografia';
import Clases from './paginas/Clases';
import Composicion from './paginas/Composicion';
import Contacto from './paginas/Contacto';
import Direccion from './paginas/Direccion';
import GlosaPiano from './paginas/GlosaPiano';
import Inicio from './paginas/Inicio';
import Laboratorio from './paginas/Laboratorio';
import Piano from './paginas/Piano';
import { useRevelar } from './revelar';
import { useRuta } from './ruta';

const paginas = {
  biografia: Biografia,
  piano: Piano,
  direccion: Direccion,
  composicion: Composicion,
  'glosa-piano': GlosaPiano,
  clases: Clases,
  agenda: Agenda,
  contacto: Contacto,
  // Página que no está en el menú: muestra las ideas de piano para probarlas.
  laboratorio: Laboratorio,
};

// La pestaña dice en qué página está, y el foco pasa al contenido: así los lectores de pantalla leen la página
// nueva y Tab sigue desde ahí. Al entrar al sitio no se mueve el foco.
function useCambioDePagina(pagina) {
  const anterior = useRef(null);
  useEffect(() => {
    const nombre = pagina === 'laboratorio' ? 'Laboratorio' : secciones.find((s) => s.id === pagina)?.nombre;
    document.title = nombre
      ? `${nombre} · ${artista.nombre}`
      : `${artista.nombre} · pianista, director y compositor`;
    if (anterior.current !== null && anterior.current !== pagina) {
      const contenido = document.getElementById('contenido');
      contenido.inert = false; // si se vino desde el menú del celular, todavía está bloqueado
      contenido.focus({ preventScroll: true });
    }
    anterior.current = pagina;
  }, [pagina]);
}

export default function App() {
  const [pagina = '', detalle] = useRuta();
  const { opciones, elegir, ...botonera } = useOpciones();
  const Pagina = paginas[pagina];
  const esInicio = !Pagina;
  const sobreFoto = esInicio && opciones.portada !== 'marco';
  useCambioDePagina(pagina);
  // Con el movimiento en la clave, al cambiarlo desde la botonera se ve de nuevo cómo aparecen las cosas.
  useRevelar(`${pagina}/${detalle ?? ''}/${opciones.movimiento}`);

  return (
    <OpcionesContexto.Provider value={{ opciones, elegir }}>
      {/* La portada enmarcada tiene fondo claro: ahí el menú va con su color desde arriba. */}
      <Cabecera actual={pagina} sobreFoto={sobreFoto} />
      <main id="contenido" className={sobreFoto ? 'principal principal--inicio' : 'principal'} tabIndex={-1}>
        {esInicio ? <Inicio portada={opciones.portada} /> : <Pagina motivo={detalle} />}
      </main>
      <Pie />
      {(MOSTRAR_OPCIONES || opciones.fotos === 'duotono') && <FiltroDuotono paleta={opciones.paleta} />}
      {MOSTRAR_OPCIONES && (
        <Opciones opciones={opciones} elegir={elegir} {...botonera} />
      )}
    </OpcionesContexto.Provider>
  );
}
