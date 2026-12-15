// Íconos de redes, en trazo simple. Heredan el color del texto.
const trazos = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
  facebook: <path d="M14 21v-7.5h2.6l.4-3H14V8.6c0-.9.3-1.5 1.6-1.5H17V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8.3v3h2.5V21" />,
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
      <path d="M10.2 9.3v5.4l4.6-2.7z" fill="currentColor" stroke="none" />
    </>
  ),
  threads: (
    <path d="M16.6 11.2c-.4-2.6-2.2-3.7-4.4-3.7-2.4 0-4 1.5-4.2 2.4M16.6 11.2c1.9.9 3 2.4 3 4.2 0 3-2.9 5.1-7.3 5.1-5 0-7.8-3.3-7.8-8.5S7.3 3.5 12.3 3.5c3.7 0 6.2 1.8 7.2 4.8M16.6 11.2c-.9-.4-2.1-.6-3.4-.6-2.6 0-4.3 1.2-4.3 2.9 0 1.5 1.3 2.6 3.1 2.6 2.7 0 4.5-1.8 4.6-4.9z" />
  ),
};

export function Icono({ nombre, tamano = 20 }) {
  return (
    <svg
      width={tamano}
      height={tamano}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {trazos[nombre]}
    </svg>
  );
}
