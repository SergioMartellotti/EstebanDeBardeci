// Íconos de la pestaña, armados con los colores de la paleta elegida.

export function faviconIniciales({ panel, acento }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="${panel}"/><text x="32" y="44" font-family="Georgia, serif" font-size="30" text-anchor="middle" fill="${acento}">EdB</text></svg>`;
}

// Tres blancas y dos negras, vistas de frente, con el paño del teclado en el color de acento arriba.
export function faviconTeclas({ panel, acento, claro }) {
  const blancas = [0, 1, 2]
    .map((i) => `<rect x="${9 + i * 15.67}" y="17" width="14.4" height="38" rx="2.5" fill="${claro}"/>`)
    .join('');
  const negras = [1, 2]
    .map((i) => `<rect x="${9 + i * 15.67 - 4.6 + (i === 1 ? -1.4 : 1.4)}" y="15" width="9.2" height="24" rx="2" fill="${panel}"/>`)
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="${panel}"/><rect x="9" y="10" width="46" height="5" rx="1" fill="${acento}"/>${blancas}${negras}</svg>`;
}

const comoUrl = (svg) => `data:image/svg+xml,${encodeURIComponent(svg)}`;

// Lee los colores de la paleta que está puesta y cambia el ícono y el color de la barra del navegador.
export function aplicarFavicon(tipo) {
  const estilos = getComputedStyle(document.documentElement);
  const color = (nombre) => estilos.getPropertyValue(nombre).trim();
  const colores = { panel: color('--panel'), acento: color('--acento'), claro: color('--sobre-panel') };
  const svg = tipo === 'teclas' ? faviconTeclas(colores) : faviconIniciales(colores);
  let link = document.querySelector('link[rel="icon"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.append(link);
  }
  link.type = 'image/svg+xml';
  link.href = comoUrl(svg);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', colores.panel);
}

export const urlFavicon = (tipo, colores) => comoUrl(tipo === 'teclas' ? faviconTeclas(colores) : faviconIniciales(colores));
