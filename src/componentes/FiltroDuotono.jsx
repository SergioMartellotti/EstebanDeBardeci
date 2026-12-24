import { useEffect, useState } from 'react';

// Fotos «De la paleta»: un filtro SVG que pasa la foto a grises y reemplaza las sombras por el color oscuro
// de la paleta y las luces por el claro, como un afiche impreso a dos tintas. Lo usa styles.css (#duotono).
const canales = (color) => [1, 3, 5].map((i) => (parseInt(color.slice(i, i + 2), 16) / 255).toFixed(3));

export default function FiltroDuotono({ paleta }) {
  const [tablas, setTablas] = useState(null);

  // Se leen después de que la paleta nueva quedó puesta en <html>.
  useEffect(() => {
    const cuadro = requestAnimationFrame(() => {
      const estilos = getComputedStyle(document.documentElement);
      const [oscuro, claro] = ['--panel', '--sobre-panel'].map((n) => canales(estilos.getPropertyValue(n).trim()));
      setTablas(oscuro.map((o, i) => `${o} ${claro[i]}`));
    });
    return () => cancelAnimationFrame(cuadro);
  }, [paleta]);

  if (!tablas) return null;
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <filter id="duotono" colorInterpolationFilters="sRGB">
        <feColorMatrix type="saturate" values="0" />
        <feComponentTransfer>
          <feFuncR type="table" tableValues={tablas[0]} />
          <feFuncG type="table" tableValues={tablas[1]} />
          <feFuncB type="table" tableValues={tablas[2]} />
        </feComponentTransfer>
      </filter>
    </svg>
  );
}
