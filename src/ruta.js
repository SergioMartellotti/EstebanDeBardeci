import { useEffect, useState } from 'react';

// Rutas con «#»: #/biografia, #/contacto/clases… Así el sitio funciona en GitHub Pages sin servidor.
// Devuelve la lista de partes: '' → [], '#/contacto/clases' → ['contacto', 'clases'].
function leer() {
  return window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
}

export function useRuta() {
  const [partes, setPartes] = useState(leer);

  useEffect(() => {
    const cambiar = () => {
      setPartes(leer());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', cambiar);
    return () => window.removeEventListener('hashchange', cambiar);
  }, []);

  return partes;
}

export const enlace = (ruta = '') => (ruta ? `#/${ruta}` : '#/');
