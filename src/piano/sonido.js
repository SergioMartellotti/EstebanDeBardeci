// Sonido de piano sintetizado con Web Audio, sin archivos: cada nota suma varios armónicos que se apagan
// a distinto ritmo (los agudos antes) y un filtro que oscurece el sonido después del golpe, como una cuerda.
// Solo suena cuando alguien toca una tecla: los navegadores no dejan sonar nada sin un gesto del usuario.

let ctx = null;
let salida = null;

function contexto() {
  if (!ctx) {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return null;
    ctx = new Audio();
    const compresor = ctx.createDynamicsCompressor();
    salida = ctx.createGain();
    salida.gain.value = 0.3;
    salida.connect(compresor);
    compresor.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export const frecuencia = (midi) => 440 * 2 ** ((midi - 69) / 12);

const NOMBRES = ['do', 'do♯', 're', 're♯', 'mi', 'fa', 'fa♯', 'sol', 'sol♯', 'la', 'la♯', 'si'];
export const nombreNota = (midi) => `${NOMBRES[((midi % 12) + 12) % 12]} ${Math.floor(midi / 12) - 1}`;

// [armónico, volumen]
const ARMONICOS = [
  [1, 1],
  [2, 0.45],
  [3, 0.22],
  [4, 0.12],
  [5, 0.06],
  [6, 0.035],
  [7, 0.02],
];

export function tocar(midi, intensidad = 0.8) {
  const ac = contexto();
  if (!ac) return;
  const t = ac.currentTime;
  const f = frecuencia(midi);
  const duracion = Math.min(4, Math.max(1.1, 3.4 - (midi - 48) * 0.04)); // los graves duran más

  const nota = ac.createGain();
  nota.gain.value = intensidad * 0.45;
  const filtro = ac.createBiquadFilter();
  filtro.type = 'lowpass';
  filtro.frequency.setValueAtTime(Math.min(f * 10, 10000), t);
  filtro.frequency.exponentialRampToValueAtTime(Math.max(f * 2.5, 500), t + duracion * 0.5);
  nota.connect(filtro);
  filtro.connect(salida);

  ARMONICOS.forEach(([n, volumen], i) => {
    const fa = f * n * (1 + 0.0003 * n * n); // las cuerdas de piano suenan un poco desafinadas hacia arriba
    if (fa > 12000) return;
    const osc = ac.createOscillator();
    osc.frequency.value = fa;
    const g = ac.createGain();
    const fin = t + duracion / (1 + i * 0.7);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(volumen, t + 0.005);
    g.gain.exponentialRampToValueAtTime(volumen * 0.4, t + 0.12);
    g.gain.exponentialRampToValueAtTime(0.0001, fin);
    osc.connect(g);
    g.connect(nota);
    osc.start(t);
    osc.stop(fin + 0.05);
  });
}
