import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Igual que en el sitio de Amalia: en GitHub Pages vive en sergiomartellotti.github.io/EstebanDeBardeci/,
// así que la versión publicada (npm run build y npm run preview) usa esa carpeta como base.
// Con dominio propio (por ejemplo estebandebardeci.com.ar), cambiar a base: '/'.
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/EstebanDeBardeci/' : '/',
  plugins: [react()],
}));
