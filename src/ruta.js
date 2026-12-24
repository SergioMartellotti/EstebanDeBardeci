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
    // El enlace a la página en la que ya se está no cambia la dirección: igual tiene que llevar arriba.
    const repetir = (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      const tocado = e.target.closest?.('a[href^="#/"]');
      if (tocado?.hash === window.location.hash) window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', cambiar);
    document.addEventListener('click', repetir);
    return () => {
      window.removeEventListener('hashchange', cambiar);
      document.removeEventListener('click', repetir);
    };
  }, []);

  return partes;
}

export const enlace = (ruta = '') => (ruta ? `#/${ruta}` : '#/');
