import Cabecera from './componentes/Cabecera';
import Opciones from './componentes/Opciones';
import Pie from './componentes/Pie';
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

export default function App() {
  const [pagina = '', detalle] = useRuta();
  const { opciones, elegir, reiniciar, sorpresa } = useOpciones();
  const Pagina = paginas[pagina];
  const esInicio = !Pagina;
  useRevelar(`${pagina}/${detalle ?? ''}`);

  return (
    <OpcionesContexto.Provider value={{ opciones, elegir }}>
      <Cabecera actual={pagina} sobreFoto={esInicio} />
      <main id="contenido" className={esInicio ? 'principal principal--inicio' : 'principal'} tabIndex={-1}>
        {esInicio ? <Inicio portada={opciones.portada} /> : <Pagina motivo={detalle} />}
      </main>
      <Pie />
      {MOSTRAR_OPCIONES && (
        <Opciones opciones={opciones} elegir={elegir} reiniciar={reiniciar} sorpresa={sorpresa} />
      )}
    </OpcionesContexto.Provider>
  );
}
