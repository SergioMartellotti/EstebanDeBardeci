import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource-variable/cormorant-garamond/wght.css';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import '@fontsource-variable/hanken-grotesk/wght.css';
// Schibsted Grotesk, la del rediseño: la de entrada en títulos y textos.
import '@fontsource-variable/schibsted-grotesk/wght.css';
// Letras que se pueden elegir desde la botonera. El navegador solo descarga la que se usa.
// Cuando Esteban elija, se pueden borrar las que no queden.
import '@fontsource-variable/bodoni-moda/opsz.css';
import '@fontsource-variable/bodoni-moda/opsz-italic.css';
import '@fontsource-variable/playfair-display/wght.css';
import '@fontsource-variable/playfair-display/wght-italic.css';
import '@fontsource-variable/inter-tight/wght.css';
import '@fontsource-variable/jost/wght.css';
import '@fontsource-variable/source-serif-4/opsz.css';
import '@fontsource-variable/source-serif-4/opsz-italic.css';
import '@fontsource/libre-caslon-display/400.css';
import '@fontsource/marcellus/400.css';
import '@fontsource/gloock/400.css';
import '@fontsource-variable/antonio/wght.css';
import '@fontsource-variable/nunito-sans/wght.css';
import '@fontsource-variable/libre-franklin/wght.css';
import '@fontsource-variable/eb-garamond/wght.css';
import '@fontsource-variable/eb-garamond/wght-italic.css';
import './styles.css';
import './piano/piano.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
