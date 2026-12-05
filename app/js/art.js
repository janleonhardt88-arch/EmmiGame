// Alle Grafiken als handgezeichnete SVGs (niedlich & bunt).
const INK = '#3a2a35';

export const svg = (body, { vb = '0 0 100 100', par = 'xMidYMid meet', cls = '' } = {}) =>
  `<svg viewBox="${vb}" preserveAspectRatio="${par}" class="${cls}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;

// Niedliches Gesicht
export function face(x, y, s = 1, { mouth = true, eye = INK } = {}) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g class="eyes">
    <ellipse cx="-7" cy="0" rx="2.7" ry="3.3" fill="${eye}"/>
    <ellipse cx="7" cy="0" rx="2.7" ry="3.3" fill="${eye}"/>
    <circle cx="-6.1" cy="-1.3" r="1.05" fill="#fff"/>
    <circle cx="7.9" cy="-1.3" r="1.05" fill="#fff"/>
    <circle cx="-7.8" cy="1" r=".5" fill="#fff" opacity=".7"/><circle cx="6.2" cy="1" r=".5" fill="#fff" opacity=".7"/></g>
    ${mouth ? `<path d="M-3 4.2 Q0 7.4 3 4.2" stroke="${eye}" stroke-width="1.7" fill="none" stroke-linecap="round"/>` : ''}
    <ellipse cx="-11.5" cy="4.5" rx="3.2" ry="1.9" fill="#ff7aa8" opacity=".55"/>
    <ellipse cx="11.5" cy="4.5" rx="3.2" ry="1.9" fill="#ff7aa8" opacity=".55"/>
  </g>`;
}

const LEAF = 'fill="#62cc5c" stroke="#2f8f3a" stroke-width="2.2" stroke-linejoin="round"';

// ---------- Pflanzen ----------
const PLANT_ART = {
  carrot: () => `
    <path d="M50 34 C44 22 36 16 30 18 C36 23 42 29 47 36Z" ${LEAF}/>
    <path d="M50 34 C49 20 53 10 58 9 C56 18 54 26 53 36Z" ${LEAF}/>
    <path d="M51 35 C58 24 66 21 71 23 C65 27 59 31 54 37Z" ${LEAF}/>
    <path d="M33 40 Q50 30 67 40 Q65 62 50 94 Q35 62 33 40Z" fill="#ff9636" stroke="#d9661a" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M42 68 h6 M53 76 h6 M45 84 h4" stroke="#d9661a" stroke-width="2.2" stroke-linecap="round"/>
    ${face(50, 51, 0.9)}`,
  tomato: () => `
    <circle cx="50" cy="64" r="27" fill="#ff5a4e" stroke="#d63a30" stroke-width="2.6"/>
    <ellipse cx="38" cy="52" rx="6" ry="3.6" fill="#fff" opacity=".4" transform="rotate(-35 38 52)"/>
    <path d="M50 30 L50 40" stroke="#2f8f3a" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M50 37 L43 33 L46 39 L37 41 L46 43 L44 48 L50 44 L56 48 L54 43 L63 41 L54 39 L57 33Z" fill="#4cbb4a" stroke="#2f8f3a" stroke-width="2" stroke-linejoin="round"/>
    ${face(50, 66)}`,
  strawberry: () => `
    <path d="M50 94 C30 82 23 62 27 50 C31 40 42 38 50 42 C58 38 69 40 73 50 C77 62 70 82 50 94Z" fill="#ff4f6d" stroke="#d12f4f" stroke-width="2.6" stroke-linejoin="round"/>
    ${[[35, 54], [65, 54], [33, 67], [67, 67], [41, 79], [59, 79], [50, 87]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.6" ry="2.4" fill="#ffe27a"/>`).join('')}
    <path d="M50 45 L39 37 L46 36 L42 28 L50 33 L58 28 L54 36 L61 37Z" fill="#4cbb4a" stroke="#2f8f3a" stroke-width="2" stroke-linejoin="round"/>
    ${face(50, 61, 0.9)}`,
  pumpkin: () => `
    <path d="M50 40 L50 30 Q52 23 59 21" stroke="#6b8f2a" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path d="M55 31 Q69 21 77 31 Q66 37 55 31Z" ${LEAF}/>
    <ellipse cx="31" cy="66" rx="16" ry="23" fill="#ff9a2e" stroke="#d96f12" stroke-width="2.6"/>
    <ellipse cx="69" cy="66" rx="16" ry="23" fill="#ff9a2e" stroke="#d96f12" stroke-width="2.6"/>
    <ellipse cx="50" cy="66" rx="18" ry="26" fill="#ffad48" stroke="#d96f12" stroke-width="2.6"/>
    ${face(50, 66)}`,
  sunflower: () => `
    <path d="M50 95 L50 52" stroke="#3fa34a" stroke-width="5" stroke-linecap="round"/>
    <path d="M50 80 Q36 68 28 74 Q38 86 50 82Z" ${LEAF}/>
    <path d="M50 73 Q64 61 72 67 Q62 79 50 75Z" ${LEAF}/>
    ${Array.from({ length: 12 }, (_, i) => `<ellipse cx="50" cy="18" rx="6.5" ry="11" fill="#ffd23b" stroke="#e6a100" stroke-width="2" transform="rotate(${i * 30} 50 36)"/>`).join('')}
    <circle cx="50" cy="36" r="14" fill="#b9813f" stroke="#8a5a26" stroke-width="2.4"/>
    ${face(50, 36, 0.78)}`,
  radish: () => `
    <path d="M49 46 C34 34 28 20 36 14 C45 15 50 30 49 46Z" ${LEAF}/>
    <path d="M51 46 C66 34 72 20 64 14 C55 15 50 30 51 46Z" ${LEAF}/>
    <path d="M50 84 Q51 90 48.5 96" stroke="#e8c4d2" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <circle cx="50" cy="64" r="22" fill="#ff4f9a" stroke="#cf2f78" stroke-width="2.6"/>
    <path d="M37 76 Q50 92 63 76 Q50 81 37 76Z" fill="#fff0f6"/>
    ${face(50, 61, 0.9)}`,
};

export function plant(type) {
  return svg((PLANT_ART[type] || PLANT_ART.carrot)(), { par: 'xMidYMax meet' });
}

// Keimling – wächst mit dem Fortschritt (0..1)
export function sprout(progress) {
  if (progress < 0.5) {
    return svg(`
      <path d="M50 95 Q50 84 50 76" stroke="#3fa34a" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M50 79 Q39 68 33 73 Q39 83 50 79Z" ${LEAF}/>
      <path d="M50 77 Q61 66 67 71 Q61 81 50 77Z" ${LEAF}/>`, { par: 'xMidYMax meet' });
  }
  return svg(`
    <path d="M50 95 Q48 76 50 56" stroke="#3fa34a" stroke-width="4.5" stroke-linecap="round" fill="none"/>
    <path d="M50 84 Q36 74 29 80 Q37 90 50 86Z" ${LEAF}/>
    <path d="M50 76 Q64 66 71 72 Q63 82 50 78Z" ${LEAF}/>
    <path d="M50 64 Q40 52 34 57 Q40 67 50 66Z" ${LEAF}/>
    <path d="M50 60 Q60 48 66 53 Q60 63 50 62Z" ${LEAF}/>
    <circle cx="50" cy="53" r="5" fill="#a6e38a" stroke="#2f8f3a" stroke-width="2"/>`, { par: 'xMidYMax meet' });
}

// ---------- Tiere ----------
function spikes(cx, cy, rx, ry, n) {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2;
    const k = i % 2 ? 0.8 : 1.08;
    pts.push(`${(cx + Math.cos(a) * rx * k).toFixed(1)},${(cy + Math.sin(a) * ry * k).toFixed(1)}`);
  }
  return pts.join(' ');
}

const ANIMAL_ART = {
  chicken: () => `
    <path d="M42 82 L41 93 M37 93 L45 93 M58 82 L59 93 M55 93 L63 93" stroke="#ff9a2e" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M24 58 Q12 60 17 72 Q24 71 28 64Z" fill="#f4ece4" stroke="#cdbfb3" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M76 58 Q88 60 83 72 Q76 71 72 64Z" fill="#f4ece4" stroke="#cdbfb3" stroke-width="2.4" stroke-linejoin="round"/>
    <ellipse cx="50" cy="60" rx="28" ry="26" fill="#fff" stroke="#cdbfb3" stroke-width="2.6"/>
    <path d="M42 36 Q39 26 46 28 Q48 19 53 27 Q57 20 59 30 Q61 35 56 36Z" fill="#ff5252" stroke="#d63333" stroke-width="2" stroke-linejoin="round"/>
    ${face(50, 54, 0.85, { mouth: false })}
    <path d="M45 59 L55 59 L50 66Z" fill="#ffb02e" stroke="#e08a00" stroke-width="1.6" stroke-linejoin="round"/>
    <ellipse cx="50" cy="69" rx="2.4" ry="3" fill="#ff5252"/>`,
  bunny: () => `
    <g transform="rotate(-12 38 34)"><ellipse cx="38" cy="22" rx="8" ry="19" fill="#fff" stroke="#cbc2d6" stroke-width="2.4"/><ellipse cx="38" cy="23" rx="4" ry="13" fill="#ffc2d8"/></g>
    <g transform="rotate(12 62 34)"><ellipse cx="62" cy="22" rx="8" ry="19" fill="#fff" stroke="#cbc2d6" stroke-width="2.4"/><ellipse cx="62" cy="23" rx="4" ry="13" fill="#ffc2d8"/></g>
    <ellipse cx="50" cy="78" rx="23" ry="16" fill="#fff" stroke="#cbc2d6" stroke-width="2.4"/>
    <ellipse cx="38" cy="92" rx="8" ry="4" fill="#fff" stroke="#cbc2d6" stroke-width="2.2"/>
    <ellipse cx="62" cy="92" rx="8" ry="4" fill="#fff" stroke="#cbc2d6" stroke-width="2.2"/>
    <circle cx="50" cy="54" r="21" fill="#fff" stroke="#cbc2d6" stroke-width="2.4"/>
    ${face(50, 52, 0.82, { mouth: false })}
    <ellipse cx="50" cy="58" rx="2.8" ry="2" fill="#ff7aa8"/>
    <path d="M50 60 Q47.5 63.5 45 61.5 M50 60 Q52.5 63.5 55 61.5" stroke="${INK}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,
  hedgehog: () => `
    <polygon points="${spikes(50, 58, 36, 32, 16)}" fill="#8a5a3b" stroke="#5e3a22" stroke-width="2.4" stroke-linejoin="round"/>
    <ellipse cx="38" cy="91" rx="7" ry="4" fill="#d9b48a"/>
    <ellipse cx="62" cy="91" rx="7" ry="4" fill="#d9b48a"/>
    <ellipse cx="50" cy="67" rx="21" ry="18" fill="#f5d6ad" stroke="#c9a074" stroke-width="2.4"/>
    ${face(50, 63, 0.8, { mouth: false })}
    <ellipse cx="50" cy="71" rx="3.6" ry="2.8" fill="${INK}"/>
    <circle cx="49" cy="70" r="1" fill="#fff"/>`,
  sheep: () => {
    const cl = [[30, 60, 13], [42, 52, 14], [58, 52, 14], [70, 60, 13], [62, 72, 14], [38, 72, 14], [50, 64, 16]];
    return `
    <rect x="35" y="78" width="7" height="16" rx="3" fill="#5a4a5e"/>
    <rect x="58" y="78" width="7" height="16" rx="3" fill="#5a4a5e"/>
    ${cl.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 2.4}" fill="#d9d2df"/>`).join('')}
    ${cl.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join('')}
    <ellipse cx="34" cy="50" rx="8" ry="4" fill="#ffe3d1" stroke="#d9b49c" stroke-width="2" transform="rotate(-25 34 50)"/>
    <ellipse cx="66" cy="50" rx="8" ry="4" fill="#ffe3d1" stroke="#d9b49c" stroke-width="2" transform="rotate(25 66 50)"/>
    <ellipse cx="50" cy="55" rx="14" ry="15" fill="#ffe3d1" stroke="#d9b49c" stroke-width="2.4"/>
    <circle cx="44" cy="40" r="6" fill="#fff" stroke="#d9d2df" stroke-width="2"/>
    <circle cx="50" cy="38" r="6.5" fill="#fff" stroke="#d9d2df" stroke-width="2"/>
    <circle cx="56" cy="40" r="6" fill="#fff" stroke="#d9d2df" stroke-width="2"/>
    ${face(50, 55, 0.72)}`;
  },
};

export function animal(type) {
  return svg((ANIMAL_ART[type] || ANIMAL_ART.chicken)(), { par: 'xMidYMax meet' });
}

// ---------- Emmi (frei gestaltbar: Frisur, Haarfarbe, Haut, Kleidung, Extras) ----------
export const SKINS = [['#ffdcc2', '#e8b896'], ['#f7cfa6', '#dba97c'], ['#e0ac7a', '#bf8a56'], ['#b97a4a', '#955c30'], ['#8a5a3b', '#683f25']];

export const OUTFITS = {
  heart: { shirt: '#ff7eb6', shirtO: '#e2559a', legs: '#7b5bd6', legsO: '#5a3fb0', emblem: 'heart' },
  star: { shirt: '#3fb8a8', shirtO: '#2a8f82', legs: '#2f4a8a', legsO: '#213566', emblem: 'star' },
  stripes: { shirt: '#ffffff', shirtO: '#c9c2d6', legs: '#3b8cff', legsO: '#2a66c9', stripes: '#ff5a7a' },
  sport: { shirt: '#62cc5c', shirtO: '#3fa34a', legs: '#3a2a35', legsO: '#241a22', emblem: 'bolt' },
  flower: { shirt: '#ffd23b', shirtO: '#e6a100', skirt: '#ff8cc6', skirtO: '#e2559a', emblem: 'flower' },
  overalls: { shirt: '#ffd23b', shirtO: '#e6a100', legs: '#4f8fd6', legsO: '#2f66a8', overall: true },
  rainbow: { shirt: '#9b7bff', shirtO: '#7356e0', skirt: '#ff8cc6', skirtO: '#e2559a', rainbow: true, emblem: 'star' },
  princess: { shirt: '#c9a7ff', shirtO: '#9b7bff', skirt: '#b38cff', skirtO: '#8a63e0', long: true, emblem: 'gem' },
  dino: { shirt: '#62cc5c', shirtO: '#3fa34a', legs: '#4f8fd6', legsO: '#2f66a8', emblem: 'dino' },
  unicorn: { shirt: '#fff0f8', shirtO: '#f0a8c8', skirt: '#d9ccff', skirtO: '#a98bff', long: true, rainbow: true, emblem: 'horn' },
  pajama: { shirt: '#bfe0ff', shirtO: '#7fb3e6', legs: '#bfe0ff', legsO: '#7fb3e6', emblem: 'moon', dots: '#fff6a0' },
  hero: { shirt: '#ff5a5a', shirtO: '#c9443a', legs: '#3b6fd6', legsO: '#2a4fa8', emblem: 'bolt', cape: '#e2453c' },
  mermaid: { shirt: '#5fd3c0', shirtO: '#2a9f8c', skirt: '#3fb8a8', skirtO: '#2a8f82', long: true, emblem: 'shell', fin: true },
  raincoat: { shirt: '#ffd23b', shirtO: '#e6a100', legs: '#4f8fd6', legsO: '#2f66a8', coat: true },
  winter: { shirt: '#ff8cc6', shirtO: '#e2559a', legs: '#5a4a5e', legsO: '#3a2a35', emblem: 'snow', scarf: '#4fb3ff' },
  sailor: { shirt: '#ffffff', shirtO: '#c9c2d6', skirt: '#2f4a8a', skirtO: '#213566', sailor: true },
};
export const EYES = { dark: '#3a2a35', brown: '#7a4a2c', blue: '#2f7fd6', green: '#2f8f3a', violet: '#7356e0', grey: '#6f7a88' };
export const SHOES = {
  white: ['#ffffff', '#c9c2d6'], pink: ['#ff8cc6', '#e2559a'], purple: ['#9b7bff', '#7356e0'], red: ['#ff5a5a', '#c9443a'],
  boots: ['#ffd23b', '#e6a100'], gold: ['#f4c430', '#c99a00'],
};

export const TUTUS = {
  pink: { body: '#ff8cc6', bodyO: '#e2559a', skirt: '#ffc2dc', tights: '#ffd9ea', tightsO: '#f0b4cf' },
  lila: { body: '#a98bff', bodyO: '#7356e0', skirt: '#d9ccff', tights: '#ece6ff', tightsO: '#c9bdf0' },
  mint: { body: '#5fd3c0', bodyO: '#2a9f8c', skirt: '#bff0e8', tights: '#e3f8f4', tightsO: '#aadfd5' },
  sun: { body: '#ffc93b', bodyO: '#e6a100', skirt: '#ffe9a6', tights: '#fff5d6', tightsO: '#ecd9a0' },
  sky: { body: '#5aa9ff', bodyO: '#2f7fd6', skirt: '#c4e0ff', tights: '#e4f1ff', tightsO: '#b0cdeb' },
};

const HO = 'stroke="rgba(0,0,0,.16)" stroke-width="1.6" stroke-linejoin="round"';
const normLook = (x) => ({ hair: '#7a4a2c', style: 'bun', skin: 0, acc: 'none', casual: 'heart', tutu: 'pink', eyes: 'dark', cheek: 'none', shoes: 'white', ...(typeof x === 'string' ? { hair: x } : (x || {})) });

// Haare hinter dem Kopf / Körper
function hairBack(L) {
  const h = L.hair;
  switch (L.style) {
    case 'bun': return `<circle cx="50" cy="14" r="9" fill="${h}" ${HO}/>`;
    case 'buns2': return `<circle cx="31" cy="19" r="8.5" fill="${h}" ${HO}/><circle cx="69" cy="19" r="8.5" fill="${h}" ${HO}/>`;
    case 'pigtails': return `<path d="M29 36 Q12 42 16 66 Q24 72 30 58Z" fill="${h}" ${HO}/><path d="M71 36 Q88 42 84 66 Q76 72 70 58Z" fill="${h}" ${HO}/>`;
    case 'ponytail': return `<path d="M66 20 Q94 16 91 50 Q89 68 78 72 Q85 52 75 38Z" fill="${h}" ${HO}/>`;
    case 'long': return `<path d="M26 36 Q18 70 26 90 L74 90 Q82 70 74 36Z" fill="${h}" ${HO}/>`;
    case 'wavy': return `<path d="M26 36 Q16 60 24 72 Q18 82 28 92 Q38 86 44 94 Q50 88 56 94 Q62 86 72 92 Q82 82 76 72 Q84 60 74 36Z" fill="${h}" ${HO}/>`;
    case 'curly': return [[28, 30], [24, 44], [26, 58], [32, 68], [72, 30], [76, 44], [74, 58], [68, 68], [36, 18], [50, 13], [64, 18]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="${h}" ${HO}/>`).join('');
    case 'afro': return `<circle cx="50" cy="34" r="31" fill="${h}" ${HO}/>${[[22, 22], [30, 9], [50, 4], [70, 9], [78, 22], [82, 40], [18, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${h}"/>`).join('')}`;
    case 'sidepony': return `<path d="M28 30 Q8 34 10 58 Q12 74 22 80 Q16 60 30 44Z" fill="${h}" ${HO}/>`;
    case 'twobraids': return '';
    default: return '';
  }
}

// Haare vor dem Gesicht (Pony) und über den Schultern
function hairFront(L) {
  const h = L.hair;
  let s = `<path d="M27 42 Q25 15 50 15 Q75 15 73 42 Q68 29 58 28 Q52 23 46 29 Q35 29 27 42Z" fill="${h}"/>
    <path d="M36 22 Q44 17.5 52 18" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".38"/>
    <path d="M56 18.6 Q59 19 61 20" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".3"/>`;
  if (L.style === 'bob') s += `<path d="M27 38 Q21 56 30 66 Q37 56 33 38Z" fill="${h}" ${HO}/><path d="M73 38 Q79 56 70 66 Q63 56 67 38Z" fill="${h}" ${HO}/>`;
  if (L.style === 'pigtails') s += `<circle cx="27" cy="39" r="3.4" fill="#ff5a9a"/><circle cx="73" cy="39" r="3.4" fill="#ff5a9a"/>`;
  if (L.style === 'ponytail') s += `<circle cx="70" cy="23" r="3.4" fill="#ff5a9a"/>`;
  if (L.style === 'curly') s += [[32, 22], [42, 18], [54, 18], [66, 22]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${h}"/>`).join('');
  if (L.style === 'sidepony') s += `<circle cx="27" cy="30" r="3.4" fill="#ffd23b"/>`;
  if (L.style === 'twobraids') {
    for (const side of [-1, 1]) {
      s += [[50 + side * 23, 46], [50 + side * 26, 55], [50 + side * 27, 64], [50 + side * 26, 73]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4.8" ry="5.2" fill="${h}" ${HO}/>`).join('')
        + `<circle cx="${50 + side * 26}" cy="79" r="2.6" fill="#ff5a9a"/>`;
    }
  }
  if (L.style === 'braid') {
    s += [[73, 46], [76, 55], [77, 64], [76, 73], [75, 82]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5.2" ry="5.6" fill="${h}" ${HO}/>`).join('')
      + `<circle cx="75" cy="88" r="2.8" fill="#ff5a9a"/><path d="M73 90 L75 97 L77 90Z" fill="${h}"/>`;
  }
  return s;
}

// Gesicht: Sommersprossen, Glitzer, Aufkleber
function cheek(L) {
  switch (L.cheek) {
    case 'freckles': return [[37, 47], [40, 49], [35, 50], [63, 47], [60, 49], [65, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="0.9" fill="#b8754a"/>`).join('');
    case 'heart': return '<path d="M38 52 C36.5 50.5 35.5 49.5 36.2 48.5 C37 47.8 37.8 48.2 38 49 C38.2 48.2 39 47.8 39.8 48.5 C40.5 49.5 39.5 50.5 38 52Z" fill="#ff5a7a"/>';
    case 'star': return '<path d="M62 46.5 L62.9 48.8 L65.3 49 L63.5 50.5 L64.1 52.9 L62 51.6 L59.9 52.9 L60.5 50.5 L58.7 49 L61.1 48.8Z" fill="#ffd23b" stroke="#e6a100" stroke-width=".5"/>';
    case 'glitter': return [[36, 46], [64, 46], [39, 50], [61, 50]].map(([x, y]) => `<path d="M${x} ${y - 1.6} L${x + 0.5} ${y - 0.5} L${x + 1.6} ${y} L${x + 0.5} ${y + 0.5} L${x} ${y + 1.6} L${x - 0.5} ${y + 0.5} L${x - 1.6} ${y} L${x - 0.5} ${y - 0.5}Z" fill="#c9a7ff"/>`).join('');
    case 'rosy': return '<ellipse cx="38" cy="49" rx="4.5" ry="2.6" fill="#ff5a9a" opacity=".45"/><ellipse cx="62" cy="49" rx="4.5" ry="2.6" fill="#ff5a9a" opacity=".45"/>';
    default: return '';
  }
}

function accessory(L) {
  switch (L.acc) {
    case 'captain': return '<path d="M26 30 Q26 12 50 11 Q74 12 74 30Z" fill="#fff" stroke="#c9c2d6" stroke-width="1.8"/><rect x="26" y="26" width="48" height="6" rx="2" fill="#2f4a8a"/><path d="M30 31 Q50 40 70 31 Q50 35 30 31Z" fill="#213566"/><circle cx="50" cy="20" r="4.5" fill="#ffd23b" stroke="#e6a100" stroke-width="1"/><path d="M50 17.5 V22.5 M47.8 19 Q50 23 52.2 19" stroke="#2f4a8a" stroke-width="1" fill="none"/>';
    case 'sunglasses': return '<path d="M35 40 H65" stroke="#3a2a35" stroke-width="2"/><rect x="35" y="39" width="12" height="8" rx="3.5" fill="#3a2a35"/><rect x="53" y="39" width="12" height="8" rx="3.5" fill="#3a2a35"/><path d="M37 41 L40 41" stroke="#fff" stroke-width="1.2" opacity=".7"/><path d="M55 41 L58 41" stroke="#fff" stroke-width="1.2" opacity=".7"/>';
    case 'headphones': return '<path d="M26 40 Q26 12 50 12 Q74 12 74 40" stroke="#9b7bff" stroke-width="4" fill="none"/><rect x="21" y="36" width="9" height="14" rx="4" fill="#ff7eb6" stroke="#e2559a" stroke-width="1.6"/><rect x="70" y="36" width="9" height="14" rx="4" fill="#ff7eb6" stroke="#e2559a" stroke-width="1.6"/>';
    case 'flowercrown': return [[30, 24, '#ff8cc6'], [38, 18, '#ffd23b'], [46, 15, '#9b7bff'], [54, 15, '#ff8cc6'], [62, 18, '#ffd23b'], [70, 24, '#9b7bff']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${c}" stroke="#fff" stroke-width="1"/><circle cx="${x}" cy="${y}" r="1.2" fill="#fff6c2"/>`).join('') + '<path d="M28 27 Q50 9 72 27" stroke="#62cc5c" stroke-width="1.6" fill="none"/>';
    case 'bunnyears': return '<ellipse cx="40" cy="8" rx="5" ry="13" fill="#fff" stroke="#cbc2d6" stroke-width="1.6" transform="rotate(-12 40 8)"/><ellipse cx="40" cy="9" rx="2.4" ry="8" fill="#ffc2d8" transform="rotate(-12 40 9)"/><ellipse cx="60" cy="8" rx="5" ry="13" fill="#fff" stroke="#cbc2d6" stroke-width="1.6" transform="rotate(12 60 8)"/><ellipse cx="60" cy="9" rx="2.4" ry="8" fill="#ffc2d8" transform="rotate(12 60 9)"/><path d="M33 18 Q50 10 67 18" stroke="#ff8cc6" stroke-width="3" fill="none"/>';
    case 'unicorn': return '<path d="M46 18 L50 -4 L54 18Z" fill="#ffe27a" stroke="#e6b400" stroke-width="1.4" stroke-linejoin="round"/><path d="M47 13 L53 11 M48 7 L52 5" stroke="#e6b400" stroke-width="1.2"/><circle cx="38" cy="20" r="3" fill="#ff8cc6"/><circle cx="62" cy="20" r="3" fill="#9b7bff"/>';
    case 'cap': return '<path d="M27 30 Q28 14 50 14 Q72 14 73 30Z" fill="#4fb3ff" stroke="#2a86d6" stroke-width="1.8"/><path d="M60 29 Q78 28 86 33 Q74 35 60 33Z" fill="#2a86d6"/><circle cx="50" cy="15" r="2.4" fill="#2a86d6"/>';
    case 'witchhat': return '<path d="M24 26 Q50 20 76 26 Q50 32 24 26Z" fill="#7b5bd6" stroke="#5a3fb0" stroke-width="1.6"/><path d="M36 25 L54 -6 Q58 6 64 25Z" fill="#9b7bff" stroke="#5a3fb0" stroke-width="1.6" stroke-linejoin="round"/><path d="M38 22 H62" stroke="#ffd23b" stroke-width="3"/><path d="M50 8 L51 11 L54 11 L51.6 13 L52.5 16 L50 14.2 L47.5 16 L48.4 13 L46 11 L49 11Z" fill="#ffd23b"/>';
    case 'bow': return `<path d="M67 21 L56 13 L57 28Z M67 21 L78 13 L77 28Z" fill="#ff5a9a" stroke="#d12f78" stroke-width="1.6" stroke-linejoin="round"/><circle cx="67" cy="21" r="3.6" fill="#ff8cc6" stroke="#d12f78" stroke-width="1.4"/>`;
    case 'flower': return `${Array.from({ length: 5 }, (_, i) => `<circle cx="31" cy="20.5" r="3.6" fill="#fff" stroke="#f0a8c8" stroke-width="1" transform="rotate(${i * 72} 31 25)"/>`).join('')}<circle cx="31" cy="25" r="3" fill="#ffd23b"/>`;
    case 'headband': return `<path d="M28 33 Q50 11 72 33" stroke="#ff5a9a" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="62" cy="21" r="3.5" fill="#ffd23b"/>`;
    case 'star': return `<path d="M33 19 L35.4 25 L41.8 25.4 L36.8 29.4 L38.4 35.6 L33 32.2 L27.6 35.6 L29.2 29.4 L24.2 25.4 L30.6 25Z" fill="#ffd23b" stroke="#e6a100" stroke-width="1.4" stroke-linejoin="round"/>`;
    case 'glasses': return `<circle cx="43.3" cy="44" r="6.6" fill="rgba(255,255,255,.3)" stroke="#7356e0" stroke-width="2"/><circle cx="56.7" cy="44" r="6.6" fill="rgba(255,255,255,.3)" stroke="#7356e0" stroke-width="2"/><path d="M36.7 43 L29 40 M63.3 43 L71 40" stroke="#7356e0" stroke-width="2" stroke-linecap="round"/>`;
    case 'catears': return `<path d="M30 25 L27 5 L45 17Z" fill="${L.hair}" ${HO}/><path d="M32 20 L31 11 L40 17Z" fill="#ffc2d8"/><path d="M70 25 L73 5 L55 17Z" fill="${L.hair}" ${HO}/><path d="M68 20 L69 11 L60 17Z" fill="#ffc2d8"/>`;
    case 'crown': return `<path d="M35 20 L37 4 L45 13 L50 2 L55 13 L63 4 L65 20Z" fill="#ffd23b" stroke="#e6a100" stroke-width="1.8" stroke-linejoin="round"/><circle cx="50" cy="14" r="2.4" fill="#ff5a7a"/><circle cx="41" cy="15.5" r="1.8" fill="#4fb3ff"/><circle cx="59" cy="15.5" r="1.8" fill="#62cc5c"/>`;
    default: return '';
  }
}

function headFront(L) {
  const [skin, skinO] = SKINS[L.skin] || SKINS[0];
  return `<circle cx="50" cy="40" r="23" fill="${skin}" stroke="${skinO}" stroke-width="2.4"/>${hairFront(L)}${face(50, 44, 0.95, { eye: EYES[L.eyes] || EYES.dark })}${cheek(L)}${accessory(L)}`;
}

export function avatarHead(look) {
  const L = normLook(look);
  return svg(hairBack(L) + headFront(L), { vb: '10 -8 80 80' });
}

const EMBLEMS = {
  dino: '<path d="M40 92 Q40 82 48 80 Q52 74 58 76 Q62 78 60 82 L56 82 Q60 86 58 92 L55 92 L54 88 L48 88 L47 92Z" fill="#fff" opacity=".9"/><circle cx="57" cy="78.5" r=".9" fill="#3fa34a"/>',
  horn: '<path d="M47 92 L50 74 L53 92Z" fill="#ffe27a" stroke="#e6b400" stroke-width="1"/><circle cx="43" cy="80" r="1.6" fill="#ff8cc6"/><circle cx="57" cy="80" r="1.6" fill="#9b7bff"/>',
  moon: '<path d="M54 76 A8 8 0 1 0 54 92 A6 6 0 1 1 54 76Z" fill="#fff6a0"/>',
  shell: '<path d="M42 90 Q50 72 58 90Z" fill="#ffc2dc" stroke="#e2559a" stroke-width="1"/><path d="M50 76 V90 M46 80 L48 90 M54 80 L52 90" stroke="#e2559a" stroke-width=".8"/>',
  snow: '<path d="M50 76 V92 M43 80 L57 88 M57 80 L43 88" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
  heart: '<path d="M50 92 C44 86 40 82 43 78 C45 75 49 76 50 79 C51 76 55 75 57 78 C60 82 56 86 50 92Z" fill="#fff"/>',
  star: '<path d="M50 75 L52.6 81.4 L59.5 81.9 L54.2 86.3 L55.9 93 L50 89.3 L44.1 93 L45.8 86.3 L40.5 81.9 L47.4 81.4Z" fill="#fff"/>',
  flower: `${Array.from({ length: 5 }, (_, i) => `<circle cx="50" cy="79" r="3.6" fill="#fff" transform="rotate(${i * 72} 50 84)"/>`).join('')}<circle cx="50" cy="84" r="3" fill="#ff8cc6"/>`,
  bolt: '<path d="M53 74 L44 86 L50 86 L47 95 L57 82 L51 82Z" fill="#fff"/>',
  gem: '<path d="M50 76 L56 82 L50 92 L44 82Z" fill="#fff" opacity=".9"/><path d="M38 70 L39 73 L42 74 L39 75 L38 78 L37 75 L34 74 L37 73Z M62 88 L63 91 L66 92 L63 93 L62 96 L61 93 L58 92 L61 91Z" fill="#fff" opacity=".8"/>',
};

export function avatar(look, beltColor = '#ffffff', { outfit = 'gi', mic = false } = {}) {
  const L = normLook(look);
  const out = '#c9c2d6';
  const [skin, skinO] = SKINS[L.skin] || SKINS[0];
  const beltStroke = beltColor.toLowerCase() === '#ffffff' ? '#d8d0e2' : 'rgba(0,0,0,.18)';
  const arm = (d, sleeve, sleeveO) => `
      <path d="${d}" stroke="${sleeveO}" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path d="${d}" stroke="${sleeve}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  const armL = 'M35 70 Q22 80 27 93', armR = 'M65 70 Q80 66 88 56';
  const bareLegs = (c, cO) => `
      <path d="M44 100 L42 131 M56 100 L58 131" stroke="${cO}" stroke-width="10" stroke-linecap="round"/>
      <path d="M44 100 L42 131 M56 100 L58 131" stroke="${c}" stroke-width="6.5" stroke-linecap="round"/>`;
  const [shoeC, shoeO] = SHOES[L.shoes] || SHOES.white;
  const sneakers = L.shoes === 'boots'
    ? `<path d="M33 124 H45 V134 Q45 137 41 137 H31 Q30 133 33 131Z M55 124 H67 V131 Q70 133 69 137 H59 Q55 137 55 134Z" fill="${shoeC}" stroke="${shoeO}" stroke-width="1.8" stroke-linejoin="round"/>`
    : `<ellipse cx="39" cy="134" rx="8" ry="4" fill="${shoeC}" stroke="${shoeO}" stroke-width="1.8"/>
      <ellipse cx="61" cy="134" rx="8" ry="4" fill="${shoeC}" stroke="${shoeO}" stroke-width="1.8"/>
      ${L.shoes === 'gold' || L.shoes === 'purple' ? '<circle cx="36" cy="133" r=".9" fill="#fff"/><circle cx="64" cy="133" r=".9" fill="#fff"/>' : ''}`;
  let cape = '';
  let legs, torso, sleeve = skin, sleeveO = skinO;
  if (outfit === 'tutu') {
    const T = TUTUS[L.tutu] || TUTUS.pink;
    legs = `${bareLegs(T.tights, T.tightsO)}
      <ellipse cx="40" cy="134" rx="6.5" ry="3.4" fill="${T.body}" stroke="${T.bodyO}" stroke-width="1.6"/>
      <ellipse cx="60" cy="134" rx="6.5" ry="3.4" fill="${T.body}" stroke="${T.bodyO}" stroke-width="1.6"/>`;
    torso = `
      <path d="M36 67 Q50 60 64 67 L62 99 L38 99Z" fill="${T.body}" stroke="${T.bodyO}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M22 101 Q50 88 78 101 Q74 110 64 107 Q57 113 50 108 Q43 113 36 107 Q26 110 22 101Z" fill="${T.skirt}" stroke="${T.body}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M28 100 Q50 92 72 100" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>
      <circle cx="50" cy="72" r="2.4" fill="#fff"/>`;
  } else if (outfit === 'casual') {
    const O = OUTFITS[L.casual] || OUTFITS.heart;
    if (O.cape) cape = `<path d="M34 66 Q22 100 26 126 Q50 132 74 126 Q78 100 66 66Z" fill="${O.cape}" stroke="#a82a24" stroke-width="2" stroke-linejoin="round"/>`;
    legs = O.skirt
      ? bareLegs(skin, skinO) + sneakers
      : `<path d="M37 100 L34 131 L46 131 L50 108 L54 131 L66 131 L63 100Z" fill="${O.legs}" stroke="${O.legsO}" stroke-width="2.4" stroke-linejoin="round"/>${sneakers}`;
    torso = `<path d="M32 67 Q50 59 68 67 L66 102 L34 102Z" fill="${O.shirt}" stroke="${O.shirtO}" stroke-width="2.4" stroke-linejoin="round"/>`;
    if (O.dots) torso += [[40, 72], [58, 70], [46, 96], [62, 94], [38, 88]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="${O.dots}"/>`).join('');
    if (O.coat) torso += `<path d="M32 67 Q50 59 68 67 L70 116 L30 116Z" fill="${O.shirt}" stroke="${O.shirtO}" stroke-width="2.4" stroke-linejoin="round"/><path d="M50 66 V116" stroke="${O.shirtO}" stroke-width="2"/>${[76, 88, 100].map((y) => `<circle cx="54" cy="${y}" r="1.8" fill="${O.shirtO}"/>`).join('')}`;
    if (O.sailor) torso += '<path d="M36 66 L50 84 L64 66 L60 64 L50 76 L40 64Z" fill="#2f4a8a"/><path d="M47 82 L50 92 L53 82Z" fill="#ff5a5a"/>';
    if (O.stripes) torso += `<path d="M34 73 H66 M34 81 H66 M35 89 H65 M35 97 H65" stroke="${O.stripes}" stroke-width="3.2"/>`;
    if (O.overall) torso += `<path d="M42 78 L40 65 M58 78 L60 65" stroke="${O.legs}" stroke-width="4" stroke-linecap="round"/><rect x="40" y="76" width="20" height="18" rx="3" fill="${O.legs}" stroke="${O.legsO}" stroke-width="2"/><path d="M34 92 H66 L66 102 H34Z" fill="${O.legs}" stroke="${O.legsO}" stroke-width="2" stroke-linejoin="round"/><circle cx="50" cy="84" r="2.6" fill="#ffd23b"/>`;
    else if (O.emblem) torso += EMBLEMS[O.emblem];
    if (O.skirt) {
      torso += O.long
        ? `<path d="M33 96 Q50 90 67 96 L80 127 Q50 137 20 127Z" fill="${O.skirt}" stroke="${O.skirtO}" stroke-width="2.4" stroke-linejoin="round"/><path d="M24 121 Q50 130 76 121" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>`
        : `<path d="M31 97 Q50 91 69 97 L76 116 Q50 125 24 116Z" fill="${O.skirt}" stroke="${O.skirtO}" stroke-width="2.4" stroke-linejoin="round"/>`;
      if (O.fin) torso += `<path d="M20 127 Q10 138 22 138 L36 131 M80 127 Q90 138 78 138 L64 131" fill="${O.skirt}" stroke="${O.skirtO}" stroke-width="2"/>${[[38, 108], [50, 112], [62, 108], [44, 120], [56, 120]].map(([x, y]) => `<path d="M${x - 4} ${y} Q${x} ${y + 5} ${x + 4} ${y}" stroke="${O.skirtO}" stroke-width="1.4" fill="none"/>`).join('')}`;
      if (O.rainbow) torso += `<path d="M27 107 Q50 115 73 107" stroke="#ffd23b" stroke-width="3" fill="none"/><path d="M26 111.5 Q50 119.5 74 111.5" stroke="#4fb3ff" stroke-width="3" fill="none"/>`;
    }
  } else {
    sleeve = '#fff'; sleeveO = out;
    legs = `
      <path d="M37 100 L33 132 L46 132 L50 108 L54 132 L67 132 L63 100Z" fill="#fff" stroke="${out}" stroke-width="2.4" stroke-linejoin="round"/>
      <ellipse cx="39" cy="134" rx="7" ry="3.4" fill="${skin}" stroke="${skinO}" stroke-width="1.8"/>
      <ellipse cx="61" cy="134" rx="7" ry="3.4" fill="${skin}" stroke="${skinO}" stroke-width="1.8"/>`;
    torso = `
      <path d="M32 67 Q50 59 68 67 L66 102 L34 102Z" fill="#fff" stroke="${out}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M42 64 L55 90 M58 64 L48 84" stroke="${out}" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="33" y="87" width="34" height="7" rx="2.5" fill="${beltColor}" stroke="${beltStroke}" stroke-width="1.5"/>
      <path d="M48 94 L44 106 M52 94 L56 106" stroke="${beltColor}" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M48 94 L44 106 M52 94 L56 106" stroke="${beltStroke}" stroke-width="1" stroke-linecap="round" fill="none" opacity=".6"/>`;
  }
  const micSvg = mic ? `<g transform="rotate(-25 90 52)"><rect x="87.5" y="50" width="5" height="15" rx="2" fill="#5a4a5e"/><circle cx="90" cy="46" r="6" fill="#d9d2df" stroke="#8a7a96" stroke-width="1.8"/></g>` : '';
  return svg(`
    <ellipse cx="50" cy="136" rx="26" ry="4" fill="rgba(0,0,0,.12)"/>
    ${cape}
    ${hairBack(L)}
    ${legs}
    <g class="arm-l">${arm(armL, sleeve, sleeveO)}<circle cx="27" cy="95" r="5" fill="${skin}" stroke="${skinO}" stroke-width="1.8"/></g>
    ${torso}
    <g class="arm-r">${arm(armR, sleeve, sleeveO)}${micSvg}<ellipse cx="90" cy="53" rx="4" ry="6.5" fill="${skin}" stroke="${skinO}" stroke-width="1.8" transform="rotate(35 90 53)"/></g>
    <path d="M58 66 Q67 68 67 80 L66 102 L60 102 Q63 84 58 66Z" fill="rgba(0,0,0,.07)"/>
    <path d="M38 68 Q36 76 37 84" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".28"/>
    ${headFront(L)}
    ${outfit === 'casual' && (OUTFITS[L.casual] || {}).scarf ? `<path d="M36 62 Q50 70 64 62 L64 68 Q50 76 36 68Z M56 66 L60 84 L54 84 L52 68Z" fill="${OUTFITS[L.casual].scarf}" stroke="#2a86d6" stroke-width="1.4" stroke-linejoin="round"/>` : ''}`, { vb: '0 -8 100 148', par: 'xMidYMax meet' });
}

// ---------- Kleinteile & Icons ----------
export const star = () => svg(`<path d="M50 9 L61 36 L90 38 L68 57 L75 86 L50 70 L25 86 L32 57 L10 38 L39 36Z" fill="#ffd23b" stroke="#e6a100" stroke-width="6" stroke-linejoin="round"/><ellipse cx="40" cy="42" rx="5" ry="3" fill="#fff" opacity=".6" transform="rotate(-30 40 42)"/>`);

export const drop = () => svg(`<path d="M50 8 C50 8 20 46 20 64 A30 30 0 0 0 80 64 C80 46 50 8 50 8Z" fill="#4fb3ff" stroke="#2a86d6" stroke-width="6"/><ellipse cx="38" cy="62" rx="5" ry="8" fill="#fff" opacity=".6"/>`);

export const beltIcon = (color) => svg(`
  <rect x="2" y="14" width="96" height="16" rx="5" fill="${color}" stroke="rgba(0,0,0,.25)" stroke-width="2.5"/>
  <path d="M44 28 L34 48 M56 28 L66 48" stroke="${color}" stroke-width="9" stroke-linecap="round"/>
  <path d="M44 28 L34 48 M56 28 L66 48" stroke="rgba(0,0,0,.2)" stroke-width="1.5" stroke-linecap="round"/>
  <rect x="40" y="10" width="20" height="24" rx="5" fill="${color}" stroke="rgba(0,0,0,.25)" stroke-width="2.5"/>`, { vb: '0 0 100 50' });

export const wateringCan = () => svg(`
  <path d="M70 46 L92 26 L96 30 L76 56Z" fill="#8fd0ff" stroke="#3b8fd6" stroke-width="3" stroke-linejoin="round"/>
  <ellipse cx="94" cy="27" rx="5" ry="7" fill="#8fd0ff" stroke="#3b8fd6" stroke-width="3" transform="rotate(45 94 27)"/>
  <path d="M30 34 Q30 18 50 18 Q70 18 70 34" stroke="#ff7eb6" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M22 36 L78 36 L72 86 Q50 92 28 86Z" fill="#ff9ccb" stroke="#e2559a" stroke-width="3.2" stroke-linejoin="round"/>
  ${face(50, 60, 1)}`);

export const basket = () => svg(`
  <path d="M30 46 Q50 6 70 46" stroke="#c97a35" stroke-width="7" fill="none" stroke-linecap="round"/>
  <circle cx="40" cy="44" r="12" fill="#ff5a4e" stroke="#d63a30" stroke-width="3"/>
  <path d="M60 50 L66 26 M62 30 L70 22 M62 30 L56 22" stroke="#2f8f3a" stroke-width="4" stroke-linecap="round"/>
  <path d="M16 46 L84 46 L76 86 Q50 92 24 86Z" fill="#ffb86b" stroke="#c97a35" stroke-width="4" stroke-linejoin="round"/>
  <path d="M22 60 L78 60 M26 74 L74 74" stroke="#c97a35" stroke-width="3"/>`);

export const sproutIcon = () => svg(`
  <path d="M14 78 Q50 66 86 78 L86 92 L14 92Z" fill="#a8754d" stroke="#734a2e" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M50 76 Q50 56 50 46" stroke="#3fa34a" stroke-width="5" stroke-linecap="round" fill="none"/>
  <path d="M50 52 Q30 32 18 42 Q30 60 50 52Z" ${LEAF}/>
  <path d="M50 48 Q68 26 82 36 Q70 56 50 48Z" ${LEAF}/>`);

export const dojoIcon = () => svg(`
  <path d="M10 40 L50 14 L90 40Z" fill="#e2453c" stroke="#a82a24" stroke-width="3.5" stroke-linejoin="round"/>
  <rect x="20" y="40" width="60" height="46" fill="#fff4e0" stroke="#b98245" stroke-width="3.5"/>
  <path d="M50 40 L50 86 M20 62 L80 62" stroke="#b98245" stroke-width="3"/>
  <rect x="26" y="68" width="48" height="8" rx="2" fill="#3a2a35"/>`);

export const iconSound = () => svg(`<path d="M18 38 L36 38 L56 20 L56 80 L36 62 L18 62Z" fill="#9b7bff" stroke="#6d4fd6" stroke-width="4" stroke-linejoin="round"/><path d="M68 34 Q78 50 68 66 M76 24 Q92 50 76 76" stroke="#6d4fd6" stroke-width="6" fill="none" stroke-linecap="round"/>`);
export const iconMute = () => svg(`<path d="M18 38 L36 38 L56 20 L56 80 L36 62 L18 62Z" fill="#cfc3e6" stroke="#9a8cb8" stroke-width="4" stroke-linejoin="round"/><path d="M68 38 L88 62 M88 38 L68 62" stroke="#e2559a" stroke-width="7" stroke-linecap="round"/>`);
export const iconLock = () => svg(`<path d="M32 44 V32 Q32 14 50 14 Q68 14 68 32 V44" stroke="#9a8cb8" stroke-width="8" fill="none"/><rect x="22" y="42" width="56" height="44" rx="10" fill="#cfc3e6" stroke="#9a8cb8" stroke-width="4"/><circle cx="50" cy="62" r="6" fill="#7a6a96"/>`);
export const iconSpeaker = () => svg(`<path d="M18 38 L36 38 L56 20 L56 80 L36 62 L18 62Z" fill="#ff9ccb" stroke="#e2559a" stroke-width="4" stroke-linejoin="round"/><path d="M68 34 Q78 50 68 66 M76 24 Q92 50 76 76" stroke="#e2559a" stroke-width="6" fill="none" stroke-linecap="round"/>`);
export const bolt = () => svg(`<path d="M58 6 L22 56 L46 56 L38 94 L78 40 L54 40Z" fill="#ffd23b" stroke="#e6a100" stroke-width="5" stroke-linejoin="round"/>`);

export const sun = () => svg(`
  <g class="rays">${Array.from({ length: 12 }, (_, i) => `<path d="M50 4 L54 16 L46 16Z" fill="#ffc93b" transform="rotate(${i * 30} 50 50)"/>`).join('')}</g>
  <circle cx="50" cy="50" r="30" fill="#ffe14d" stroke="#f5b400" stroke-width="3"/>
  ${face(50, 50, 1.3)}`);

export const hills = () => svg(`
  <defs><linearGradient id="h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdeeb4"/><stop offset="1" stop-color="#a9df8c"/></linearGradient>
  <linearGradient id="h2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b3e597"/><stop offset="1" stop-color="#94d673"/></linearGradient></defs>
  <path d="M0 64 Q12 40 24 50 Q36 28 52 46 Q66 22 82 42 Q92 30 100 40 L100 100 L0 100Z" fill="#d6ecf5" opacity=".7"/>
  <path d="M0 70 Q15 30 35 52 Q55 20 75 48 Q90 32 100 46 L100 100 L0 100Z" fill="url(#h1)"/>
  <path d="M0 82 Q25 50 50 72 Q75 52 100 70 L100 100 L0 100Z" fill="url(#h2)"/>
  <path d="M0 92 Q50 74 100 90 L100 100 L0 100Z" fill="#8fd46b"/>`, { par: 'none' });

export const fence = () => {
  let p = '';
  for (let x = 2; x < 400; x += 22) {
    p += `<path d="M${x} 46 L${x} 14 L${x + 7} 6 L${x + 14} 14 L${x + 14} 46Z" fill="#fff6e8" stroke="#d9b98f" stroke-width="2.5" stroke-linejoin="round"/>`;
  }
  return svg(`<rect x="0" y="18" width="400" height="7" rx="3" fill="#f3dfc4" stroke="#d9b98f" stroke-width="2"/><rect x="0" y="34" width="400" height="7" rx="3" fill="#f3dfc4" stroke="#d9b98f" stroke-width="2"/>${p}`, { vb: '0 0 400 50', par: 'xMinYMax slice' });
};

export const boardHalf = (side) => {
  const body = side === 'l'
    ? `<path d="M4 6 L100 6 L94 26 L102 46 L95 66 L100 94 L4 94Z" fill="#eebd7f" stroke="#b98245" stroke-width="4" stroke-linejoin="round"/>
       <path d="M16 30 Q50 24 84 32 M14 62 Q46 70 82 60" stroke="#d09a5a" stroke-width="3" fill="none" stroke-linecap="round"/>`
    : `<path d="M0 6 L96 6 L96 94 L0 94 L-5 66 L2 46 L-6 26Z" fill="#eebd7f" stroke="#b98245" stroke-width="4" stroke-linejoin="round"/>
       <path d="M10 32 Q46 26 84 30 M12 60 Q50 68 84 62" stroke="#d09a5a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  return svg(body, { vb: '0 0 100 100', par: 'none' });
};

export const appIcon = () => svg(`
  <rect width="100" height="100" fill="#bfe8ff"/>
  <path d="M0 70 Q50 56 100 70 L100 100 L0 100Z" fill="#8fd46b"/>
  <g transform="translate(14 6) scale(.72)">${PLANT_ART.sunflower()}</g>`);

// ---------- Vokabel-Bilder ----------
const O = (c) => `stroke="${c}" stroke-width="2.6" stroke-linejoin="round"`;
const THINGS = {
  cat: () => `
    <path d="M28 44 L26 18 L46 34Z" fill="#ffb066" ${O('#d98a3a')}/><path d="M72 44 L74 18 L54 34Z" fill="#ffb066" ${O('#d98a3a')}/>
    <path d="M31 38 L30 25 L41 34Z" fill="#ffc2d8"/><path d="M69 38 L70 25 L59 34Z" fill="#ffc2d8"/>
    <ellipse cx="50" cy="58" rx="30" ry="26" fill="#ffb066" ${O('#d98a3a')}/>
    <path d="M44 36 L46 44 M50 34 L50 43 M56 36 L54 44" stroke="#e8913f" stroke-width="3" stroke-linecap="round"/>
    ${face(50, 56, 0.9, { mouth: false })}
    <path d="M47 62 L53 62 L50 65Z" fill="#ff7aa8"/>
    <path d="M50 65 Q47 69 44 67 M50 65 Q53 69 56 67" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M24 60 L10 57 M24 65 L10 67 M76 60 L90 57 M76 65 L90 67" stroke="#d98a3a" stroke-width="1.6" stroke-linecap="round"/>`,
  dog: () => `
    <ellipse cx="25" cy="50" rx="10" ry="20" fill="#a8703e" ${O('#7a4a2c')} transform="rotate(15 25 50)"/>
    <ellipse cx="75" cy="50" rx="10" ry="20" fill="#a8703e" ${O('#7a4a2c')} transform="rotate(-15 75 50)"/>
    <ellipse cx="50" cy="55" rx="27" ry="27" fill="#ecc89e" ${O('#b98d62')}/>
    <ellipse cx="62" cy="44" rx="8" ry="7" fill="#d9a974"/>
    <ellipse cx="50" cy="68" rx="13" ry="10" fill="#fff3e4"/>
    ${face(50, 52, 0.9, { mouth: false })}
    <ellipse cx="50" cy="63" rx="4.5" ry="3.2" fill="${INK}"/>
    <path d="M50 66 L50 70 Q46 74 43 71 M50 70 Q54 74 57 71" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M47 72 Q50 80 53 72Z" fill="#ff7aa8"/>`,
  fish: () => `
    <path d="M74 52 L94 36 L92 68Z" fill="#ff9a2e" ${O('#d96f12')}/>
    <path d="M44 34 Q52 20 62 34Z" fill="#ff9a2e" ${O('#d96f12')}/>
    <ellipse cx="46" cy="52" rx="32" ry="21" fill="#4fb3ff" ${O('#2a86d6')}/>
    <path d="M56 38 Q62 52 56 66" stroke="#2a86d6" stroke-width="2.4" fill="none"/>
    <circle cx="30" cy="48" r="4.5" fill="${INK}"/><circle cx="31.5" cy="46.5" r="1.4" fill="#fff"/>
    <path d="M20 58 Q25 62 30 58" stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <ellipse cx="37" cy="57" rx="3.2" ry="1.9" fill="#ff7aa8" opacity=".6"/>
    <circle cx="12" cy="34" r="3" fill="none" stroke="#7cc8ff" stroke-width="2"/><circle cx="18" cy="24" r="2" fill="none" stroke="#7cc8ff" stroke-width="2"/>`,
  bird: () => `
    <path d="M46 34 Q44 22 52 24 Q50 28 54 32" fill="#ffb02e" ${O('#e08a00')}/>
    <path d="M42 86 L40 94 M58 86 L60 94" stroke="#ff9a2e" stroke-width="3" stroke-linecap="round"/>
    <circle cx="50" cy="60" r="28" fill="#ffd23b" ${O('#e6a100')}/>
    <path d="M24 62 Q12 56 16 72 Q24 74 30 68Z" fill="#ffc21a" ${O('#e6a100')}/>
    <path d="M76 62 Q88 56 84 72 Q76 74 70 68Z" fill="#ffc21a" ${O('#e6a100')}/>
    ${face(50, 56, 0.85, { mouth: false })}
    <path d="M45 61 L55 61 L50 67Z" fill="#ff8a2e" ${O('#e06a00')}/>`,
  apple: () => `
    <path d="M50 30 Q50 22 54 16" stroke="#7a4a2c" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M53 26 Q64 14 74 22 Q64 32 53 26Z" ${LEAF}/>
    <path d="M50 32 C38 24 20 30 22 54 C24 76 38 90 50 84 C62 90 76 76 78 54 C80 30 62 24 50 32Z" fill="#ff4f4f" ${O('#d12f2f')}/>
    <ellipse cx="34" cy="46" rx="5" ry="8" fill="#fff" opacity=".35" transform="rotate(20 34 46)"/>
    ${face(50, 58)}`,
  banana: () => `
    <path d="M80 18 Q86 54 60 78 Q36 96 16 82 Q14 78 20 78 Q44 82 60 60 Q74 40 72 20Z" fill="#ffe14d" ${O('#e6b400')}/>
    <path d="M72 20 L74 12 L82 14 L80 18Z" fill="#8a6a2a" ${O('#5e4515')}/>
    <path d="M16 82 L12 84" stroke="#5e4515" stroke-width="4" stroke-linecap="round"/>
    ${face(58, 64, 0.8)}`,
  sun: () => `${Array.from({ length: 12 }, (_, i) => `<path d="M50 4 L55 18 L45 18Z" fill="#ffc93b" transform="rotate(${i * 30} 50 50)"/>`).join('')}
    <circle cx="50" cy="50" r="28" fill="#ffe14d" ${O('#f5b400')}/>${face(50, 50, 1.2)}`,
  moon: () => `
    <path d="M62 12 A38 38 0 1 0 88 66 A30 30 0 1 1 62 12Z" fill="#ffe27a" ${O('#e6b400')}/>
    <path d="M28 52 Q32 56 36 52 M44 60 Q48 64 52 60" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M36 66 Q40 70 44 66" stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <ellipse cx="30" cy="62" rx="3.2" ry="1.9" fill="#ff7aa8" opacity=".55"/>
    <path d="M80 22 L82 28 L88 30 L82 32 L80 38 L78 32 L72 30 L78 28Z" fill="#ffd23b"/>`,
  star: () => `<path d="M50 9 L61 36 L90 38 L68 57 L75 86 L50 70 L25 86 L32 57 L10 38 L39 36Z" fill="#ffd23b" stroke="#e6a100" stroke-width="4" stroke-linejoin="round"/>${face(50, 52, 0.8)}`,
  flower: () => `
    <path d="M50 94 L50 56" stroke="#3fa34a" stroke-width="5" stroke-linecap="round"/>
    <path d="M50 82 Q36 70 28 76 Q38 88 50 84Z" ${LEAF}/>
    ${Array.from({ length: 6 }, (_, i) => `<circle cx="50" cy="20" r="13" fill="#ff8cc6" stroke="#e2559a" stroke-width="2.4" transform="rotate(${i * 60} 50 38)"/>`).join('')}
    <circle cx="50" cy="38" r="12" fill="#ffd23b" ${O('#e6a100')}/>${face(50, 38, 0.65)}`,
  tree: () => `
    <path d="M44 94 L46 60 L54 60 L56 94Z" fill="#a8703e" ${O('#7a4a2c')}/>
    <circle cx="34" cy="46" r="18" fill="#62cc5c" ${O('#2f8f3a')}/><circle cx="66" cy="46" r="18" fill="#62cc5c" ${O('#2f8f3a')}/>
    <circle cx="50" cy="32" r="22" fill="#62cc5c" ${O('#2f8f3a')}/><circle cx="50" cy="52" r="18" fill="#62cc5c"/>
    <path d="M24 54 Q50 70 76 54 Q66 62 50 63 Q34 62 24 54Z" fill="#3fa34a" opacity=".45"/>
    <path d="M36 22 Q44 13 56 14" stroke="#a6ef94" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
    <circle cx="24" cy="40" r="3" fill="#a6ef94" opacity=".7"/>
    <circle cx="30" cy="50" r="3.5" fill="#ff4f4f"/><circle cx="68" cy="40" r="3.5" fill="#ff4f4f"/><circle cx="58" cy="58" r="3.5" fill="#ff4f4f"/>
    ${face(48, 40, 0.8)}`,
  house: () => `
    <rect x="22" y="46" width="56" height="44" rx="3" fill="#ffe3b8" ${O('#d9a86a')}/>
    <path d="M14 50 L50 18 L86 50Z" fill="#ff6b5e" ${O('#c9443a')}/>
    <rect x="62" y="22" width="9" height="16" fill="#b0806a" ${O('#7a5040')}/>
    <path d="M42 90 L42 70 Q50 62 58 70 L58 90Z" fill="#a8703e" ${O('#7a4a2c')}/>
    <rect x="28" y="56" width="11" height="11" rx="2" fill="#8fd0ff" ${O('#3b8fd6')}/>
    <rect x="61" y="56" width="11" height="11" rx="2" fill="#8fd0ff" ${O('#3b8fd6')}/>
    <path d="M50 38 C47 35 45 33 46.5 31 C48 30 49.5 30.5 50 32 C50.5 30.5 52 30 53.5 31 C55 33 53 35 50 38Z" fill="#fff"/>`,
  heart: () => `<path d="M50 88 C20 66 8 48 16 32 C24 16 44 18 50 32 C56 18 76 16 84 32 C92 48 80 66 50 88Z" fill="#ff5a7a" ${O('#d12f4f')}/>
    <ellipse cx="30" cy="36" rx="6" ry="4" fill="#fff" opacity=".45" transform="rotate(-35 30 36)"/>${face(50, 50, 0.95)}`,
  ball: () => `
    <circle cx="50" cy="52" r="34" fill="#fff" ${O('#c9c2d6')}/>
    <path d="M50 18 A34 34 0 0 1 84 52 L50 52Z" fill="#ff7eb6"/><path d="M16 52 A34 34 0 0 0 50 86 L50 52Z" fill="#4fb3ff"/>
    <path d="M50 18 A34 34 0 0 0 16 52 L50 52Z" fill="#ffd23b"/>
    <circle cx="50" cy="52" r="34" fill="none" ${O('#9a8cb8')}/>
    <ellipse cx="36" cy="34" rx="7" ry="4" fill="#fff" opacity=".6" transform="rotate(-35 36 34)"/>`,
};

export function thing(id) { return svg((THINGS[id] || THINGS.star)()); }

export function colorBlob(color) {
  const stroke = color.toLowerCase() === '#ffffff' ? '#c9c2d6' : 'rgba(0,0,0,.22)';
  return svg(`<path d="M50 12 C66 10 74 22 84 28 C96 36 90 50 88 60 C86 74 92 86 76 90 C62 94 56 84 44 88 C28 92 12 86 12 70 C12 58 4 48 12 36 C20 24 34 14 50 12Z" fill="${color}" stroke="${stroke}" stroke-width="3"/>
    <ellipse cx="34" cy="34" rx="9" ry="5" fill="#fff" opacity=".45" transform="rotate(-30 34 34)"/>`);
}

const NUM_COLORS = ['#ff7eb6', '#9b7bff', '#4fb3ff', '#62cc5c', '#ff9a2e', '#ff5a7a', '#3fb8a8', '#e6a100', '#7b5bd6', '#ff6b5e'];
export function numberCard(n) {
  const c = NUM_COLORS[(n - 1) % NUM_COLORS.length];
  return svg(`<circle cx="50" cy="50" r="40" fill="${c}" stroke="rgba(0,0,0,.15)" stroke-width="3"/>
    <text x="50" y="52" text-anchor="middle" dominant-baseline="central" font-family="Nunito, sans-serif" font-weight="800" font-size="52" fill="#fff">${n}</text>`);
}

// ---------- Perlen ----------
export function beadBody(b) {
  const { color = '#ff7eb6', shape = 'round', label = null } = b || {};
  const dark = 'rgba(0,0,0,.22)';
  let body;
  if (shape === 'heart') body = `<path d="M50 86 C22 66 10 50 18 34 C26 18 44 20 50 34 C56 20 74 18 82 34 C90 50 78 66 50 86Z" fill="${color}" stroke="${dark}" stroke-width="4"/>`;
  else if (shape === 'star') body = `<path d="M50 8 L61 36 L91 38 L68 57 L76 88 L50 71 L24 88 L32 57 L9 38 L39 36Z" fill="${color}" stroke="${dark}" stroke-width="4" stroke-linejoin="round"/>`;
  else if (shape === 'flower') body = `${Array.from({ length: 5 }, (_, i) => `<circle cx="50" cy="26" r="17" fill="${color}" stroke="${dark}" stroke-width="3.5" transform="rotate(${i * 72} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="14" fill="#fff6c2" stroke="${dark}" stroke-width="3"/>`;
  else if (shape === 'cube') body = `<rect x="14" y="14" width="72" height="72" rx="14" fill="${color}" stroke="${dark}" stroke-width="4"/>`;
  else body = `<circle cx="50" cy="50" r="38" fill="${color}" stroke="${dark}" stroke-width="4"/>`;
  const shine = `<ellipse cx="36" cy="34" rx="9" ry="6" fill="#fff" opacity=".5" transform="rotate(-30 36 34)"/>`;
  const txt = label != null ? `<text x="50" y="52" text-anchor="middle" dominant-baseline="central" font-family="Nunito, sans-serif" font-weight="800" font-size="${String(label).length > 2 ? 28 : 36}" fill="#fff" stroke="rgba(0,0,0,.25)" stroke-width="1.5" paint-order="stroke">${label}</text>` : '';
  return body + shine + txt;
}
export const bead = (b) => svg(beadBody(b));

export const box = () => svg(`
  <path d="M12 44 L88 44 L82 88 Q50 94 18 88Z" fill="#ffb3d6" stroke="#e2559a" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M8 34 Q50 22 92 34 L90 46 Q50 36 10 46Z" fill="#ff8cc6" stroke="#e2559a" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M50 28 L50 90" stroke="#ffd23b" stroke-width="6"/>
  <path d="M50 28 C40 14 30 18 36 26 C40 30 46 30 50 28 C54 30 60 30 64 26 C70 18 60 14 50 28Z" fill="#ffd23b" stroke="#e6a100" stroke-width="2.5"/>`);

export const micIcon = () => svg(`
  <path d="M30 50 Q30 72 50 72 Q70 72 70 50" stroke="#9b7bff" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M50 72 L50 88 M38 90 L62 90" stroke="#9b7bff" stroke-width="6" stroke-linecap="round"/>
  <rect x="38" y="10" width="24" height="50" rx="12" fill="#ff8cc6" stroke="#e2559a" stroke-width="4"/>
  <path d="M42 24 H58 M42 34 H58 M42 44 H58" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`);

export const yarnIcon = () => svg(`
  <circle cx="46" cy="54" r="32" fill="#ff8cc6" stroke="#e2559a" stroke-width="4"/>
  <path d="M20 40 Q46 30 72 44 M16 56 Q46 44 76 60 M22 72 Q46 60 70 76 M40 24 Q30 54 44 86 M58 24 Q70 54 58 84" stroke="#e2559a" stroke-width="3" fill="none"/>
  <path d="M76 70 Q90 80 84 94" stroke="#e2559a" stroke-width="4" fill="none" stroke-linecap="round"/>`);

export const climbIcon = () => svg(`
  <path d="M18 92 L30 8 L82 8 L90 92Z" fill="#b8c7d9" stroke="#7d8fa6" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="44" cy="26" r="7" fill="#ff7eb6"/><circle cx="64" cy="44" r="7" fill="#ffd23b"/><circle cx="42" cy="60" r="7" fill="#62cc5c"/><circle cx="66" cy="76" r="7" fill="#9b7bff"/>
  <path d="M58 8 L58 0" stroke="#e2453c" stroke-width="3"/>`);

export const bell = () => svg(`
  <path d="M50 10 L50 18" stroke="#c99257" stroke-width="5" stroke-linecap="round"/>
  <path d="M26 70 Q26 26 50 20 Q74 26 74 70 L82 78 L18 78Z" fill="#ffd23b" stroke="#e6a100" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="50" cy="84" r="7" fill="#e6a100"/>
  <ellipse cx="40" cy="40" rx="5" ry="10" fill="#fff" opacity=".5" transform="rotate(15 40 40)"/>`);

export function hold(color, i) {
  const shapes = [
    'M20 50 C20 26 40 16 56 22 C78 28 84 52 74 70 C62 88 30 86 20 50Z',
    'M16 40 C24 18 64 14 80 30 C92 44 82 72 60 80 C38 88 10 64 16 40Z',
    'M30 18 C52 10 86 30 82 56 C78 80 44 90 26 74 C10 60 12 26 30 18Z',
  ];
  return svg(`<path d="${shapes[i % 3]}" fill="${color}" stroke="rgba(0,0,0,.25)" stroke-width="4"/><ellipse cx="40" cy="38" rx="8" ry="5" fill="#fff" opacity=".45" transform="rotate(-25 40 38)"/><circle cx="52" cy="52" r="5" fill="rgba(0,0,0,.25)"/>`);
}

// ---------- Uhr ----------
export function clock(h, m) {
  const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
  const nums = Array.from({ length: 12 }, (_, i) => {
    const n = i + 1, a = (n * 30 - 90) * Math.PI / 180;
    return `<text x="${(50 + Math.cos(a) * 33).toFixed(1)}" y="${(50 + Math.sin(a) * 33).toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-family="Nunito, sans-serif" font-weight="800" font-size="9" fill="#4a3552">${n}</text>`;
  }).join('');
  const ticks = Array.from({ length: 60 }, (_, i) => `<path d="M50 6 L50 ${i % 5 ? 8 : 10}" stroke="${i % 5 ? '#d9cfe2' : '#9b7bff'}" stroke-width="${i % 5 ? 1 : 2}" transform="rotate(${i * 6} 50 50)"/>`).join('');
  return svg(`
    <circle cx="50" cy="50" r="47" fill="#fff" stroke="#ff8cc6" stroke-width="5"/>
    ${ticks}${nums}
    <path d="M50 50 L50 28" stroke="#ff5a9a" stroke-width="5.5" stroke-linecap="round" transform="rotate(${ha} 50 50)"/>
    <path d="M50 50 L50 13" stroke="#7356e0" stroke-width="3.2" stroke-linecap="round" transform="rotate(${ma} 50 50)"/>
    <circle cx="50" cy="50" r="4" fill="#4a3552"/>`);
}

// ---------- Geld ----------
export function money(c) {
  if (c >= 500) {
    const col = c === 500 ? '#9bb7a8' : c === 1000 ? '#e89a8a' : '#8ab0e8';
    return svg(`<rect x="2" y="22" width="96" height="56" rx="6" fill="${col}" stroke="rgba(0,0,0,.25)" stroke-width="3"/>
      <rect x="8" y="28" width="84" height="44" rx="4" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>
      <circle cx="74" cy="50" r="12" fill="#fff" opacity=".35"/>
      <text x="34" y="51" text-anchor="middle" dominant-baseline="central" font-family="Nunito, sans-serif" font-weight="800" font-size="26" fill="#fff" stroke="rgba(0,0,0,.25)" stroke-width="1" paint-order="stroke">${c / 100} €</text>`);
  }
  const euro = c >= 100;
  const r = { 10: 30, 20: 34, 50: 38, 100: 36, 200: 40 }[c] || 32;
  const outer = euro ? (c === 200 ? '#e3b34c' : '#c9ccd4') : '#e3b34c';
  const inner = euro ? (c === 200 ? '#c9ccd4' : '#e3b34c') : '#efc75e';
  const label = euro ? `${c / 100} €` : `${c}`;
  return svg(`<circle cx="50" cy="50" r="${r}" fill="${outer}" stroke="rgba(0,0,0,.25)" stroke-width="3"/>
    <circle cx="50" cy="50" r="${r * 0.72}" fill="${inner}"/>
    <text x="50" y="${euro ? 51 : 47}" text-anchor="middle" dominant-baseline="central" font-family="Nunito, sans-serif" font-weight="800" font-size="${euro ? 20 : 24}" fill="#5a4320">${label}</text>
    ${euro ? '' : '<text x="50" y="66" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="11" fill="#5a4320">CENT</text>'}`);
}

export const balletIcon = () => svg(`
  <path d="M30 70 Q50 52 70 70 Q62 78 50 74 Q38 78 30 70Z" fill="#ffc2dc" stroke="#ff8cc6" stroke-width="3"/>
  <path d="M40 24 Q50 18 60 24 L58 58 L42 58Z" fill="#ff8cc6" stroke="#e2559a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M22 86 Q34 74 44 84 Q36 94 22 86Z M78 86 Q66 74 56 84 Q64 94 78 86Z" fill="#ff8cc6" stroke="#e2559a" stroke-width="3"/>
  <path d="M44 84 L40 72 M56 84 L60 72" stroke="#ff8cc6" stroke-width="3" stroke-linecap="round"/>`);

export const bubbleIcon = () => svg(`
  <path d="M14 22 Q14 12 26 12 L74 12 Q86 12 86 22 L86 56 Q86 66 74 66 L44 66 L26 84 L30 66 L26 66 Q14 66 14 56Z" fill="#fff" stroke="#9b7bff" stroke-width="4" stroke-linejoin="round"/>
  <text x="50" y="40" text-anchor="middle" dominant-baseline="central" font-family="Nunito, sans-serif" font-weight="800" font-size="24" fill="#9b7bff">Olá!</text>`);

// ---------- Weltkarte: Gebäude ----------
const inner = (s) => s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
const put = (s, x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${inner(s)}</g>`;
const SHADOW = '<ellipse cx="60" cy="102" rx="48" ry="6.5" fill="rgba(40,65,30,.15)"/>';

function house({
  wall, wallO, wallS = 'rgba(120,70,50,.09)', roof, roofO, roofS = 'rgba(70,25,45,.15)',
  roofPath = 'M10 52 L60 12 L110 52Z', roofTrim = '', door = '#a8703e', doorO = '#734722',
  emblem, extra = '',
}) {
  const win = (x) => `
    <rect x="${x}" y="61" width="15" height="15" rx="3" fill="#fff2b8" stroke="${wallO}" stroke-width="2.2"/>
    <path d="M${x + 2} 72 L${x + 10} 63" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".65"/>
    <path d="M${x + 7.5} 61 V76 M${x} 68.5 H${x + 15}" stroke="${wallO}" stroke-width="1.6"/>
    <rect x="${x - 1.5}" y="75" width="18" height="4.2" rx="1.8" fill="${door}" stroke="${doorO}" stroke-width="1.4"/>
    <circle cx="${x + 3}" cy="74.5" r="2.3" fill="#ff7eb6"/><circle cx="${x + 7.5}" cy="73.8" r="2.4" fill="#ffd23b"/><circle cx="${x + 12}" cy="74.5" r="2.3" fill="#62cc5c"/>`;
  return `${SHADOW}
    <rect x="22" y="48" width="76" height="52" rx="4" fill="${wall}" stroke="${wallO}" stroke-width="2.6"/>
    <path d="M84 48 H94 Q98 48 98 52 V96 Q98 100 94 100 H84Z" fill="${wallS}"/>
    <rect x="22" y="48" width="76" height="6" fill="rgba(58,42,53,.1)"/>
    <rect x="20" y="95" width="80" height="5.5" rx="2.5" fill="#d9d2e2" stroke="#9e95ad" stroke-width="1.8"/>
    <path d="${roofPath}" fill="${roof}" stroke="${roofO}" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M26 42 Q40 28 54 20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".32"/>
    ${roofTrim}
    <rect x="46" y="97" width="28" height="4" rx="2" fill="#e6dff0" stroke="#9e95ad" stroke-width="1.4"/>
    <path d="M49 99 V78 Q60 67 71 78 V99Z" fill="${door}" stroke="${doorO}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M55 78 V98 M65 78 V98" stroke="${doorO}" stroke-width="1.2" opacity=".4"/>
    <circle cx="66.5" cy="88" r="1.9" fill="#ffd23b" stroke="#c98400" stroke-width=".8"/>
    ${win(27.5)}${win(77.5)}
    <circle cx="60" cy="39" r="15" fill="#fffdf8" stroke="${roofO}" stroke-width="2.6"/>
    <circle cx="60" cy="39" r="12.5" fill="none" stroke="${roofS}" stroke-width="1.2"/>
    ${put(emblem, 48.5, 27.5, 0.23)}
    ${extra}`;
}

const PLACE_ART = {
  harbor: () => `
    <ellipse cx="60" cy="96" rx="55" ry="10" fill="#70c4fc" stroke="#3b94dc" stroke-width="2"/>
    <ellipse cx="44" cy="94" rx="26" ry="4.5" fill="#9cdbff" opacity=".55"/>
    <path d="M12 96 q6 -3.5 12 0 t12 0 M72 101 q6 -3.5 12 0 t12 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".85"/>
    <path d="M10 82 V96 M22 82 V95 M34 82 V96" stroke="#7a4c26" stroke-width="3.4" stroke-linecap="round"/>
    <rect x="3" y="75" width="38" height="8" rx="2.5" fill="#d49c60" stroke="#8a5a2e" stroke-width="2"/>
    <path d="M6 78 H38" stroke="#f0c892" stroke-width="1.6" stroke-linecap="round"/>
    <rect x="9" y="70" width="5" height="6" rx="1.5" fill="#6b5c70" stroke="#3a2a35" stroke-width="1.5"/>
    <ellipse cx="105" cy="87" rx="11.5" ry="5" fill="#b7b1c2" stroke="#857e94" stroke-width="1.8"/>
    <path d="M101 26 L66 17 L66 40 L101 33Z" fill="#fff3a8" opacity=".36"/>
    <path d="M96.5 86 L101 36 H111 L115.5 86Z" fill="#fff" stroke="#b6aec4" stroke-width="2" stroke-linejoin="round"/>
    <path d="M98.7 66 H113.3 L114.3 76 H97.7Z M100.1 48 H111.9 L112.6 56 H99.4Z" fill="#ff5a5a"/>
    <path d="M108.5 36 H111 L115.5 86 H110Z" fill="rgba(58,42,53,.11)"/>
    <circle cx="106" cy="61" r="2.2" fill="#7cc8ff" stroke="#3b8fd6" stroke-width="1.2"/>
    <rect x="97.5" y="34" width="17" height="3.5" rx="1.5" fill="#d8d2e2" stroke="#857e94" stroke-width="1.4"/>
    <rect x="100" y="25" width="12" height="9.5" rx="2" fill="#ffe066" stroke="#d99400" stroke-width="1.8"/>
    <path d="M103 26 V34 M109 26 V34" stroke="#d99400" stroke-width="1.2"/>
    <path d="M98 25 Q106 16 114 25Z" fill="#ff5a5a" stroke="#c93e34" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="106" cy="17.5" r="2" fill="#ffd23b" stroke="#c98400" stroke-width="1.2"/>
    <g transform="translate(24 44) scale(.46)">${shipInner({ flags: false, name: '' })}</g>`,
  garden: () => `
    <ellipse cx="60" cy="96" rx="56" ry="11" fill="#74c454" stroke="#4d9c38" stroke-width="2"/>
    <ellipse cx="52" cy="93" rx="34" ry="5.5" fill="#99e075" opacity=".6"/>
    <path d="M12 91 Q60 79 108 91 L108 98 Q60 106 12 98Z" fill="#a36e46" stroke="#754b2c" stroke-width="2" stroke-linejoin="round"/>
    <path d="M22 93 Q60 86 98 93" stroke="#855634" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${put(plant('sunflower'), -5, 13, 0.80)}
    ${put(plant('carrot'), 58, 39, 0.56)}
    ${put(plant('tomato'), 38, 61, 0.37)}
    <g transform="translate(88 30) rotate(-10)">
      <path d="M0 0 Q-7 -8 -10 -2 Q-11 4 0 2Z M0 0 Q7 -8 10 -2 Q11 4 0 2Z" fill="#ff8cc6" stroke="#d94e90" stroke-width="1.2"/>
      <path d="M0 2 Q-6 8 -7 4 Q-6 2 0 2Z M0 2 Q6 8 7 4 Q6 2 0 2Z" fill="#ffd23b" stroke="#d99000" stroke-width="1"/>
      <rect x="-1.2" y="-3" width="2.4" height="8.5" rx="1.2" fill="${INK}"/>
      <path d="M-.5 -3 Q-2.5 -7 -4 -6 M.5 -3 Q2.5 -7 4 -6" stroke="${INK}" stroke-width=".9" fill="none" stroke-linecap="round"/>
    </g>
    <rect x="5" y="92" width="110" height="4.5" rx="2" fill="#ecd5b0" stroke="#c49d6c" stroke-width="1.5"/>
    ${Array.from({ length: 8 }, (_, i) => {
      const x = 6 + i * 14;
      return `<path d="M${x} 105 V90 L${x + 4.5} 84.5 L${x + 9} 90 V105Z" fill="#fff7ea" stroke="#cfa97a" stroke-width="1.9" stroke-linejoin="round"/>
        <path d="M${x + 6.5} 88 L${x + 9} 90 V105 H${x + 6.5}Z" fill="rgba(180,130,80,.16)"/>
        <circle cx="${x + 4.5}" cy="94" r=".9" fill="#c49d6c"/>`;
    }).join('')}
    <circle cx="14" cy="103" r="3" fill="#ff8cc6"/><circle cx="14" cy="103" r="1.2" fill="#ffd23b"/>
    <circle cx="106" cy="103" r="3" fill="#ffd23b"/><circle cx="106" cy="103" r="1.2" fill="#fff"/>`,
  dojo: () => `${SHADOW}
    <rect x="18" y="92" width="84" height="9" rx="3" fill="#c7c0d2" stroke="#877e99" stroke-width="2.2"/>
    <rect x="44" y="95" width="32" height="6.5" rx="2" fill="#dfd9e8" stroke="#877e99" stroke-width="1.8"/>
    <rect x="24" y="50" width="72" height="44" rx="2" fill="#fff5e0" stroke="#a66e38" stroke-width="2.6"/>
    <rect x="82" y="50" width="14" height="44" fill="rgba(166,110,56,.12)"/>
    <rect x="29" y="57" width="16" height="24" rx="1.5" fill="#fff0b8" stroke="#a66e38" stroke-width="1.8"/>
    <path d="M37 57 V81 M29 65 H45 M29 73 H45" stroke="#c48a4f" stroke-width="1.2"/>
    <rect x="75" y="57" width="16" height="24" rx="1.5" fill="#fff0b8" stroke="#a66e38" stroke-width="1.8"/>
    <path d="M83 57 V81 M75 65 H91 M75 73 H91" stroke="#c48a4f" stroke-width="1.2"/>
    <rect x="49" y="61" width="22" height="33" rx="1.5" fill="#f7e2bc" stroke="#8a5628" stroke-width="2"/>
    <path d="M60 61 V94 M49 72 H71 M49 83 H71" stroke="#a66e38" stroke-width="1.5"/>
    <path d="M24 52 H96" stroke="#8a5628" stroke-width="3"/>
    <path d="M6 52 Q26 42 42 26 L60 15 L78 26 Q94 42 114 52 Q88 50 60 50 Q32 50 6 52Z" fill="#e64c42" stroke="#a82822" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M24 38 Q60 32 96 38 M34 29 Q60 24 86 29" stroke="#c4332b" stroke-width="1.8" fill="none"/>
    <path d="M22 44 Q38 34 54 22" stroke="#ff948a" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".55"/>
    <path d="M40 16 Q60 10 80 16 L76 22 H44Z" fill="#ffd23b" stroke="#c98400" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="40" cy="15" r="2.4" fill="#ffd23b" stroke="#c98400" stroke-width="1.4"/>
    <circle cx="80" cy="15" r="2.4" fill="#ffd23b" stroke="#c98400" stroke-width="1.4"/>
    <rect x="46" y="45" width="28" height="12" rx="3" fill="#fffdf6" stroke="#8a5628" stroke-width="2"/>
    <path d="M51 51 H69" stroke="#3a2a35" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="60" cy="51" r="2.6" fill="#3a2a35"/>
    <path d="M58 52 L55 56 M62 52 L65 56" stroke="#3a2a35" stroke-width="2" stroke-linecap="round"/>
    ${[17, 103].map((x) => `<path d="M${x} 51 V56" stroke="#3a2a35" stroke-width="1.6"/>
      <ellipse cx="${x}" cy="62" rx="5.2" ry="6.5" fill="#ff6454" stroke="#b82c24" stroke-width="1.6"/>
      <path d="M${x - 4.5} 62 H${x + 4.5}" stroke="#b82c24" stroke-width="1.1"/>
      <ellipse cx="${x - 1.5}" cy="60" rx="1.4" ry="2.6" fill="#fff" opacity=".45"/>
      <path d="M${x} 68.5 V73" stroke="#ffd23b" stroke-width="1.8" stroke-linecap="round"/>`).join('')}`,
  ballet: () => house({
    wall: '#fff0f6', wallO: '#e89bbf', wallS: 'rgba(226,85,154,.1)',
    roof: '#ff88c4', roofO: '#d6458c',
    roofPath: 'M10 52 Q60 -2 110 52Z',
    roofTrim: `<path d="M12 52 Q20 58 28 52 Q36 58 44 52 Q52 58 60 52 Q68 58 76 52 Q84 58 92 52 Q100 58 108 52" fill="#ff6cb8" stroke="#d6458c" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="60" cy="18" r="3.4" fill="#ffd23b" stroke="#d68f00" stroke-width="1.6"/>`,
    door: '#eb6ca9', doorO: '#bd3b7b',
    emblem: balletIcon(),
    extra: `<path d="M52 54 C47 50 46 57 52 58 L60 56 L68 58 C74 57 73 50 68 54 L60 55Z" fill="#ff7eb6" stroke="#d6458c" stroke-width="1.4" stroke-linejoin="round"/>
      <circle cx="60" cy="55.5" r="2.2" fill="#ffd23b" stroke="#d68f00" stroke-width="1.1"/>`,
  }),
  stage: () => `${SHADOW}
    <path d="M32 32 Q60 3 88 32Z" fill="#ffd23b" stroke="#d99400" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M40 28 Q60 10 80 28" fill="none" stroke="#fff6b8" stroke-width="2.4" stroke-linecap="round"/>
    <text x="60" y="25" text-anchor="middle" font-size="14" font-weight="800" fill="#8a5200">♪</text>
    <path d="M22 22 L23.5 18 L25 22 L29 23.5 L25 25 L23.5 29 L22 25 L18 23.5Z M96 18 L97 15 L98 18 L101 19 L98 20 L97 23 L96 20 L93 19Z" fill="#ffd23b"/>
    <rect x="13" y="30" width="94" height="70" rx="7" fill="#8462de" stroke="#583ab0" stroke-width="2.8"/>
    <rect x="94" y="30" width="13" height="70" rx="5" fill="rgba(45,25,95,.18)"/>
    <rect x="23" y="42" width="74" height="48" rx="2" fill="#2c1d4c"/>
    <path d="M34 42 L56 90 H42Z M86 42 L64 90 H78Z" fill="#fff3b0" opacity=".14"/>
    <circle cx="38" cy="52" r="1.4" fill="#fff6b0" opacity=".8"/><circle cx="82" cy="50" r="1.6" fill="#fff6b0" opacity=".8"/><circle cx="72" cy="60" r="1.2" fill="#fff" opacity=".7"/>
    <rect x="22" y="88" width="76" height="11" rx="2" fill="#d49353" stroke="#8a5628" stroke-width="2"/>
    <path d="M24 93 H96" stroke="#f0ba7d" stroke-width="1.8" opacity=".6"/>
    ${put(micIcon(), 44, 47, 0.32)}
    <path d="M23 42 L50 42 Q43 72 23 87Z" fill="#d6334a" stroke="#9e1c30" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M29 44 Q28 65 23 80" stroke="#ff7084" stroke-width="2" fill="none" opacity=".5"/>
    <path d="M97 42 L70 42 Q77 72 97 87Z" fill="#d6334a" stroke="#9e1c30" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M91 44 Q92 65 97 80" stroke="#ff7084" stroke-width="2" fill="none" opacity=".5"/>
    <path d="M23 70 Q32 72 36 68 M97 70 Q88 72 84 68" stroke="#ffd23b" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M19 36 H101 V46 Q92.8 54 84.6 46 Q76.4 54 68.2 46 Q60 54 51.8 46 Q43.6 54 35.4 46 Q27.2 54 19 46Z" fill="#ee4b62" stroke="#ad2036" stroke-width="2" stroke-linejoin="round"/>
    ${[18, 102].map((x) => [44, 58, 72, 86].map((y) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#ffe066" stroke="#c98400" stroke-width=".9"/>`).join('')).join('')}
    ${[34, 50, 70, 86].map((x) => `<ellipse cx="${x}" cy="90" rx="3.4" ry="2.2" fill="#fff2a0"/>`).join('')}`,
  craft: () => `
    <circle cx="89" cy="11" r="4" fill="#fff" opacity=".82"/><circle cx="96" cy="7" r="5" fill="#fff" opacity=".68"/>
    <rect x="80" y="16" width="12" height="24" rx="1.5" fill="#d48966" stroke="#9c563a" stroke-width="2.2"/>
    <rect x="78" y="14" width="16" height="4.5" rx="1.5" fill="#b86c4e" stroke="#85442c" stroke-width="1.8"/>
    ${house({
      wall: '#fff4d6', wallO: '#d9b273', wallS: 'rgba(190,130,50,.11)',
      roof: '#9b7bff', roofO: '#6c4cd6',
      roofTrim: `<path d="M22 43 H98 M35 33 H85 M48 23 H72" stroke="#7d5ee6" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M16 53 Q60 60 104 53" stroke="#6c4cd6" stroke-width="1.3" fill="none"/>
        ${[['#ff7eb6', 24], ['#ffd23b', 38], ['#4fb3ff', 52], ['#62cc5c', 68], ['#ff9a2e', 82], ['#ff7eb6', 96]].map(([c, x]) => `<path d="M${x - 4} 54 L${x + 4} 54 L${x} 61Z" fill="${c}" stroke="rgba(58,42,53,.2)" stroke-width=".8"/>`).join('')}`,
      door: '#c4834b', doorO: '#855024',
      emblem: yarnIcon(),
    })}`,
  climb: () => `${SHADOW}
    <path d="M68 17 V4" stroke="#8a6042" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M68 4 L90 9.5 L68 15Z" fill="#ff5a7a" stroke="#c92c4e" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="75" cy="9.5" r="1.6" fill="#ffd23b"/>
    <path d="M18 93 L28 16 H84 L96 93Z" fill="#c6d5e6" stroke="#7a8ea6" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M28 16 H56 L46 58 L23 54Z" fill="#dce7f4"/>
    <path d="M56 16 H84 L96 93 H66 L54 54Z" fill="#b0c2d6"/>
    <path d="M23 54 L54 54 L89 48 M56 16 L54 54 L66 93" stroke="#8fa3ba" stroke-width="1.6" fill="none"/>
    <path d="M18 93 L28 16 M84 16 L96 93 M27 16 H85" stroke="#b57c46" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M74 17 Q84 44 76 66 Q70 80 80 91" stroke="#ff9a2e" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M74 17 Q84 44 76 66 Q70 80 80 91" stroke="#fff3c4" stroke-width="1.1" stroke-dasharray="2.5 3.5" fill="none"/>
    ${[
      [40, 29, 6.2, '#ff7eb6', '#d6458c'], [62, 27, 5.6, '#ffd23b', '#d99400'],
      [48, 44, 6.4, '#62cc5c', '#2f8f3a'], [71, 46, 5.8, '#9b7bff', '#6c4cd6'],
      [34, 61, 6.2, '#ff9a2e', '#d66d14'], [56, 65, 6.4, '#4fb3ff', '#267ec9'],
      [38, 79, 5.8, '#ffd23b', '#d99400'], [66, 80, 6.2, '#ff5a7a', '#c92c4e'],
    ].map(([x, y, r, c, o]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.78}" fill="${c}" stroke="${o}" stroke-width="1.8"/>
      <ellipse cx="${x - 1.8}" cy="${y - 1.5}" rx="${r * 0.34}" ry="${r * 0.2}" fill="#fff" opacity=".5"/>
      <circle cx="${x + 1}" cy="${y + 1}" r="1.1" fill="${o}"/>`).join('')}
    <rect x="10" y="90" width="100" height="12" rx="5" fill="#4fb3ff" stroke="#2575bf" stroke-width="2.4"/>
    <path d="M15 93.5 H105" stroke="#8fd4ff" stroke-width="2" stroke-linecap="round"/>
    <path d="M44 90 V102 M76 90 V102" stroke="#2575bf" stroke-width="1.6"/>
    <rect x="86" y="79" width="11" height="12" rx="3" fill="#ff7eb6" stroke="#d6458c" stroke-width="1.8"/>
    <ellipse cx="91.5" cy="80" rx="5.5" ry="2.2" fill="#fff" stroke="#d6458c" stroke-width="1.4"/>`,
  shop: () => `${SHADOW}
    <rect x="19" y="42" width="7" height="58" rx="1.5" fill="#c99053" stroke="#8a5628" stroke-width="2"/>
    <rect x="94" y="42" width="7" height="58" rx="1.5" fill="#c99053" stroke="#8a5628" stroke-width="2"/>
    <rect x="24" y="60" width="16" height="14" rx="2" fill="#d9a366" stroke="#8a5628" stroke-width="1.8"/>
    <circle cx="29" cy="60" r="3.6" fill="#ff5a4e" stroke="#c9362c" stroke-width="1.3"/><circle cx="35" cy="60" r="3.6" fill="#62cc5c" stroke="#2f8f3a" stroke-width="1.3"/>
    <rect x="82" y="61" width="10" height="12" rx="2" fill="#bfe8ff" stroke="#5a9bc4" stroke-width="1.5"/>
    <circle cx="85" cy="58" r="3" fill="#ffd23b"/><circle cx="89" cy="56" r="3" fill="#ff7eb6"/>
    ${put(basket(), 36, 36, 0.48)}
    <rect x="14" y="72" width="92" height="28" rx="4" fill="#f0c184" stroke="#a66e38" stroke-width="2.6"/>
    <path d="M16 82 H104 M16 91 H104" stroke="#cfa065" stroke-width="1.6"/>
    <rect x="11" y="69" width="98" height="7" rx="3" fill="#f7d29c" stroke="#a66e38" stroke-width="2.2"/>
    <rect x="44" y="79" width="32" height="16" rx="3" fill="#426b4e" stroke="#8a5628" stroke-width="2"/>
    <path d="M60 91 C57 88 55 86 56.5 84 C58 82.8 59.4 83.4 60 84.8 C60.6 83.4 62 82.8 63.5 84 C65 86 63 88 60 91Z" fill="#ff8cc6"/>
    <path d="M7 46 L19 18 H101 L113 46Z" fill="#fffaf2" stroke="#cc485d" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M19 18 H35.4 L28 46 H7Z M51.8 18 H68.2 L70.5 46 H49.5Z M84.6 18 H101 L113 46 H92Z" fill="#ff7383"/>
    <path d="M22 23 H98" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".35"/>
    <path d="M7 46 Q17.6 58 28.2 46 Q38.8 58 49.4 46 Q60 58 70.6 46 Q81.2 58 91.8 46 Q102.4 58 113 46Z" fill="#ff7383" stroke="#cc485d" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="19" cy="17" r="2.6" fill="#ffd23b" stroke="#c98400" stroke-width="1.4"/>
    <circle cx="101" cy="17" r="2.6" fill="#ffd23b" stroke="#c98400" stroke-width="1.4"/>`,
};
PLACE_ART.forest = () => `
    <ellipse cx="60" cy="101" rx="52" ry="8" fill="#6ec25a" stroke="#469638" stroke-width="2"/>
    <ellipse cx="52" cy="99" rx="30" ry="4" fill="#94de78" opacity=".55"/>
    ${[[24, 28, 0.98], [96, 28, 0.98], [60, 7, 1.24]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})">
      <rect x="-4" y="56" width="8" height="16" rx="2" fill="#8f5b30" stroke="#5e391b" stroke-width="1.8"/>
      <path d="M0 0 L-16 24 H-8 L-20 44 H-11 L-24 62 H24 L11 44 H20 L8 24 H16Z" fill="#46b050" stroke="#257530" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M0 0 L16 24 H8 L20 44 H11 L24 62 H0Z" fill="rgba(20,75,35,.15)"/>
      <path d="M-3 9 L-10 20 M-5 28 L-14 40 M-6 46 L-16 57" stroke="#8de07a" stroke-width="2" stroke-linecap="round" opacity=".75"/>
    </g>`).join('')}
    <rect x="48" y="96" width="7" height="9" rx="2.5" fill="#fff6e6" stroke="#cfa97a" stroke-width="1.6"/>
    <path d="M40 98 Q51.5 84 63 98Z" fill="#ff5a4e" stroke="#c4342a" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="47" cy="93" r="1.8" fill="#fff"/><circle cx="55" cy="91" r="2" fill="#fff"/><circle cx="57" cy="95.5" r="1.2" fill="#fff"/>
    <rect x="33" y="100" width="5" height="5.5" rx="1.8" fill="#fff6e6" stroke="#cfa97a" stroke-width="1.3"/>
    <path d="M28 101 Q35.5 92 43 101Z" fill="#ff5a4e" stroke="#c4342a" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="35" cy="97.5" r="1.3" fill="#fff"/>
    ${[[79, 98], [90, 98], [100, 98], [84.5, 91], [95, 91], [90, 84.5]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.2" fill="#e6b97c" stroke="#8a5628" stroke-width="1.8"/><circle cx="${x}" cy="${y}" r="2.2" fill="none" stroke="#b87e42" stroke-width="1.1"/>`).join('')}
    <circle cx="18" cy="100" r="2.8" fill="#ffd23b"/><circle cx="24" cy="103" r="2.4" fill="#ff8cc6"/>`;
PLACE_ART.globe = () => `<ellipse cx="60" cy="103" rx="54" ry="5.5" fill="rgba(40,65,30,.14)"/>
    <rect x="4" y="95" width="112" height="9" rx="3.5" fill="#7c8494" stroke="#565d6b" stroke-width="1.8"/>
    <path d="M12 99.5 H26 M38 99.5 H52 M64 99.5 H78 M90 99.5 H106" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>
    ${[14, 34, 54, 74, 94, 108].map((x) => `<circle cx="${x}" cy="96" r="1.2" fill="#ffe066"/>`).join('')}
    <rect x="9" y="64" width="64" height="31" rx="4" fill="#edf7ff" stroke="#76a2c4" stroke-width="2.4"/>
    <rect x="61" y="64" width="12" height="31" rx="2" fill="rgba(70,120,170,.1)"/>
    <path d="M6 65 Q41 49 76 65Z" fill="#9b7bff" stroke="#6c4cd6" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M20 60 Q41 53 62 60" stroke="#c8b6ff" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    ${[16, 28, 40, 52].map((x) => `<rect x="${x}" y="71" width="9" height="13" rx="2" fill="#7cc8ff" stroke="#3688cf" stroke-width="1.5"/>
      <path d="M${x + 2} 79 L${x + 6} 73" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity=".7"/>`).join('')}
    <rect x="61" y="79" width="9" height="16" rx="1.8" fill="#ffd23b" stroke="#d48c00" stroke-width="1.5"/>
    <path d="M82 95 L84 40 H94 L96 95Z" fill="#edf7ff" stroke="#76a2c4" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M91 40 H94 L96 95 H92Z" fill="rgba(70,120,170,.12)"/>
    <path d="M76 41 H102 L98 28 H80Z" fill="#7cc8ff" stroke="#3688cf" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M84 28 V41 M94 28 V41" stroke="#3688cf" stroke-width="1.3"/>
    <path d="M80 35 L86 30" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>
    <path d="M79 28 Q89 19 99 28Z" fill="#ff5a7a" stroke="#c92c4e" stroke-width="2" stroke-linejoin="round"/>
    <path d="M89 20 V14" stroke="#565d6b" stroke-width="2" stroke-linecap="round"/><circle cx="89" cy="13" r="2.2" fill="#ffd23b" stroke="#c98400" stroke-width="1.2"/>
    <path d="M32 25 Q20 29 8 25" stroke="#fff" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".82"/>
    <path d="M24 31 Q15 33 10 31" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".6"/>
    <g transform="translate(65 18) rotate(-14)">
      <path d="M-24 -2 L-31 -11 L-25 -11 L-17 -2Z" fill="#ff7eb6" stroke="#c93e80" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M-4 -2 L-13 -16 L-6 -16 L7 -2Z" fill="#ff7eb6" stroke="#c93e80" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M-26 -4 L13 -4 Q25 -1 14 4 L-26 4 Q-28 0 -26 -4Z" fill="#fff" stroke="#62556b" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M-25 1 H17 Q14 4 -25 4Z" fill="#e6e0f0"/>
      <path d="M12 -3.5 Q18 -2.5 19 0 H12Z" fill="#7cc8ff"/>
      <path d="M-4 2 L-13 16 L-6 16 L7 2Z" fill="#ff7eb6" stroke="#c93e80" stroke-width="1.5" stroke-linejoin="round"/>
      ${[7, 1, -5, -11, -17].map((x) => `<circle cx="${x}" cy="-0.5" r="1.4" fill="#4fb3ff"/>`).join('')}
    </g>`;

export function place(id, stage = 0) {
  if (id === 'house') return svg(`<g transform="translate(-10 -12) scale(.7)">${inner(homeStage(stage))}</g>`, { vb: '0 0 120 110', par: 'xMidYMax meet' });
  return svg((PLACE_ART[id] || PLACE_ART.garden)(), { vb: '0 0 120 110', par: 'xMidYMax meet' });
}

export const mapIcon = () => svg(`
  <path d="M10 26 L36 16 L64 26 L90 16 V78 L64 88 L36 78 L10 88Z" fill="#fff5d9" stroke="#bf8643" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M36 16 L64 26 V88 L36 78Z" fill="#f3dfb4"/>
  <path d="M14 64 Q24 54 34 62 V78 L14 84Z" fill="#a2de86" opacity=".7"/>
  <path d="M66 56 Q78 52 86 60 V76 L66 84Z" fill="#8fd4ff" opacity=".75"/>
  <path d="M20 72 Q36 60 50 64 T78 46" fill="none" stroke="#c48a47" stroke-width="2.6" stroke-dasharray="3.5 3.5" stroke-linecap="round"/>
  <path d="M36 16 V78 M64 26 V88" stroke="#d4a76a" stroke-width="3"/>
  <ellipse cx="50" cy="64" rx="8" ry="3" fill="rgba(58,42,53,.18)"/>
  <path d="M50 24 C37 24 33 40 50 62 C67 40 63 24 50 24Z" fill="#ff5a7a" stroke="#c92c4e" stroke-width="3" stroke-linejoin="round"/>
  <ellipse cx="44" cy="34" rx="2.6" ry="4.6" fill="#fff" opacity=".45" transform="rotate(18 44 34)"/>
  <circle cx="50" cy="38" r="5" fill="#fff" stroke="#c92c4e" stroke-width="1.5"/>`);

export const mapPath = () => svg(`
  <path d="M-2 62 C14 40 30 76 50 58 S 82 34 102 52" fill="none" stroke="#dec08a" stroke-width="8.8" stroke-linecap="round"/>
  <path d="M50 58 C47 62 53 66 50 70" fill="none" stroke="#dec08a" stroke-width="7.8" stroke-linecap="round"/>
  <path d="M-2 62 C14 40 30 76 50 58 S 82 34 102 52" fill="none" stroke="#f7e6c4" stroke-width="6.4" stroke-linecap="round"/>
  <path d="M50 58 C47 62 53 66 50 70" fill="none" stroke="#f7e6c4" stroke-width="5.6" stroke-linecap="round"/>
  <path d="M-2 62 C14 40 30 76 50 58 S 82 34 102 52" fill="none" stroke="#e4c68e" stroke-width="5.8" stroke-linecap="round" stroke-dasharray="0.4 4.8" opacity=".8"/>`, { par: 'none' });

// ---------- Garten-Deko ----------
const DECO_ART = {
  rainbow: () => ['#ff5a5a', '#ff9a2e', '#ffd23b', '#62cc5c', '#4fb3ff', '#9b7bff'].map((c, i) => `<path d="M${9 + i * 5} 80 A${41 - i * 5} ${41 - i * 5} 0 0 1 ${91 - i * 5} 80" fill="none" stroke="${c}" stroke-width="5.5"/>`).join('')
    + `<path d="M12 72 A38 38 0 0 1 88 72" fill="none" stroke="#fff" stroke-width="1.6" opacity=".4" stroke-linecap="round"/>
    <path d="M22 24 L23.5 20 L25 24 L29 25.5 L25 27 L23.5 31 L22 27 L18 25.5Z M77 19 L78.2 16 L79.4 19 L82.4 20.2 L79.4 21.4 L78.2 24.4 L77 21.4 L74 20.2Z" fill="#ffd23b"/>
    <g stroke="#b7cde6" stroke-width="2" stroke-linejoin="round">
      <path d="M8 89 Q4 81 11 77 Q14 68 23 73 Q31 73 32 82 Q35 89 27 90 H11 Q8 90 8 89Z" fill="#fff"/>
      <path d="M73 90 Q65 89 68 82 Q69 73 77 73 Q86 68 89 77 Q96 81 92 89 Q92 90 89 90Z" fill="#fff"/>
    </g>
    <path d="M11 87 H28 M72 87 H89" stroke="#dce8f7" stroke-width="3" stroke-linecap="round"/>`,
  pond: () => `
    <ellipse cx="50" cy="75" rx="46" ry="18" fill="#6bc5ff" stroke="#2f85d4" stroke-width="2.8"/>
    <ellipse cx="50" cy="77" rx="34" ry="11" fill="#4faef2" opacity=".55"/>
    <ellipse cx="34" cy="68" rx="14" ry="3.8" fill="#fff" opacity=".45"/>
    <ellipse cx="44" cy="74" rx="17" ry="5.5" fill="none" stroke="#fff" stroke-width="1.5" opacity=".6"/>
    <path d="M12 72 V50 M16 74 V56" stroke="#3fa34a" stroke-width="2.4" stroke-linecap="round"/>
    <ellipse cx="12" cy="48" rx="2.5" ry="5.5" fill="#8a5628" stroke="#5e391b" stroke-width="1.2"/>
    <ellipse cx="86" cy="66" rx="6" ry="3.8" fill="#b7b1c2" stroke="#857e94" stroke-width="1.6"/>
    <path d="M62 79 A11.5 5.2 0 1 1 84 78 L74 79Z" fill="#5ec958" stroke="#2b8535" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="72" cy="75" r="3.4" fill="#ff8cc6" stroke="#d6458c" stroke-width="1.2"/>
    <circle cx="77" cy="75" r="3.4" fill="#ff8cc6" stroke="#d6458c" stroke-width="1.2"/>
    <circle cx="74.5" cy="73" r="3.2" fill="#ffb8dc" stroke="#d6458c" stroke-width="1.2"/>
    <circle cx="74.5" cy="74.5" r="1.6" fill="#ffd23b"/>
    <ellipse cx="42" cy="67" rx="13.5" ry="9.5" fill="#ffd23b" stroke="#d99000" stroke-width="2.4"/>
    <path d="M33 67 Q42 72 48 66 Q43 75 34 71Z" fill="#f0b01a"/>
    <circle cx="52" cy="56" r="8.5" fill="#ffd23b" stroke="#d99000" stroke-width="2.4"/>
    <ellipse cx="49" cy="52" rx="3" ry="1.8" fill="#fff" opacity=".55" transform="rotate(-25 49 52)"/>
    <path d="M59.5 55 L67 57.5 L59.5 60Z" fill="#ff8a2e" stroke="#d65f0e" stroke-width="1.4" stroke-linejoin="round"/>
    <circle cx="54.5" cy="54" r="1.8" fill="${INK}"/><circle cx="55.1" cy="53.3" r=".6" fill="#fff"/>
    <ellipse cx="52.5" cy="58" rx="2.2" ry="1.2" fill="#ff7aa8" opacity=".6"/>`,
  bench: () => `
    <ellipse cx="50" cy="93" rx="40" ry="4.5" fill="rgba(40,65,30,.15)"/>
    <path d="M21 92 V42 M79 92 V42" stroke="#7a4c26" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M16 64 Q14 70 16 74 M84 64 Q86 70 84 74" stroke="#7a4c26" stroke-width="3.6" fill="none" stroke-linecap="round"/>
    <rect x="14" y="42" width="72" height="10" rx="4" fill="#dfad6e" stroke="#996132" stroke-width="2.4"/>
    <path d="M18 45 H82" stroke="#f5cfa0" stroke-width="2" stroke-linecap="round"/>
    <rect x="14" y="55" width="72" height="10" rx="4" fill="#dfad6e" stroke="#996132" stroke-width="2.4"/>
    <path d="M18 58 H82" stroke="#f5cfa0" stroke-width="2" stroke-linecap="round"/>
    <rect x="10" y="71" width="80" height="11" rx="4.5" fill="#ecc084" stroke="#996132" stroke-width="2.5"/>
    <path d="M15 74 H85" stroke="#fae0b8" stroke-width="2.2" stroke-linecap="round"/>
    <rect x="10" y="79" width="80" height="3" rx="1.5" fill="rgba(120,70,30,.18)"/>
    <path d="M50 52 C46.5 48.5 44 46 45.8 43.5 C47.5 41.8 49.3 42.5 50 44.3 C50.7 42.5 52.5 41.8 54.2 43.5 C56 46 53.5 48.5 50 52Z" fill="#ff5a7a" stroke="#c92c4e" stroke-width="1.3"/>
    <path d="M12 94 Q15 86 18 94 M82 94 Q85 86 88 94" stroke="#56b84b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <circle cx="15" cy="91" r="2.2" fill="#ff8cc6"/><circle cx="85" cy="91" r="2.2" fill="#ffd23b"/>`,
  birdhouse: () => `
    <ellipse cx="50" cy="96" rx="16" ry="3.5" fill="rgba(40,65,30,.15)"/>
    <rect x="46.5" y="54" width="7" height="42" rx="3" fill="#9c6538" stroke="#6b401e" stroke-width="2.2"/>
    <path d="M49 58 V92" stroke="#c48a54" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M38 96 Q42 88 46 96 M54 96 Q58 88 62 96" stroke="#56b84b" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <rect x="30" y="27" width="40" height="31" rx="3.5" fill="#fff0d1" stroke="#cfa163" stroke-width="2.4"/>
    <rect x="61" y="27" width="9" height="31" rx="2" fill="rgba(180,120,50,.12)"/>
    <path d="M32 36 H68 M32 46 H68" stroke="#ebd1a4" stroke-width="1.3"/>
    <path d="M23 31 L50 8 L77 31Z" fill="#ff6659" stroke="#c4382c" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M32 25 L48 12" stroke="#ffa89e" stroke-width="2.6" stroke-linecap="round" opacity=".6"/>
    <circle cx="50" cy="40" r="7" fill="#523624" stroke="#a66e38" stroke-width="2.2"/>
    <path d="M43 52 H57" stroke="#8a5628" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M65 18 L57 12 L60 20Z" fill="#2e8fd6" stroke="#1e6ab0" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="71" cy="18" r="7" fill="#4fb3ff" stroke="#1e6ab0" stroke-width="2"/>
    <path d="M67 19 Q71 23 75 19" stroke="#267ec9" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M77.5 16.8 L83 18.8 L77.5 20.8Z" fill="#ff8a2e" stroke="#d65f0e" stroke-width="1.2" stroke-linejoin="round"/>
    <circle cx="73" cy="16" r="1.5" fill="${INK}"/><circle cx="73.5" cy="15.4" r=".5" fill="#fff"/>
    <ellipse cx="70.8" cy="19.5" rx="1.8" ry="1" fill="#ff7aa8" opacity=".6"/>`,
  balloons: () => `
    <path d="M35 46.5 Q43 70 50 92 M65 42.5 Q57 70 50 92 M50 36.5 V92" stroke="#9687b5" stroke-width="1.8" fill="none"/>
    <path d="M44 89 Q50 84 56 89 Q50 93 44 89Z" fill="#ff7eb6" stroke="#d6458c" stroke-width="1.4"/>
    <circle cx="50" cy="89" r="2.2" fill="#ffd23b"/>
    <path d="M33 45.5 L37 45.5 L35 48.5Z" fill="#d6458c"/>
    <ellipse cx="33" cy="30.5" rx="13.5" ry="16.5" fill="#ff7eb6" stroke="#d6458c" stroke-width="2.4"/>
    <path d="M39 18.5 A13 16 0 0 1 35 45.5" fill="none" stroke="#e8589c" stroke-width="3.5" opacity=".35"/>
    <ellipse cx="27.5" cy="23.5" rx="3" ry="5.2" fill="#fff" opacity=".55" transform="rotate(20 27.5 23.5)"/>
    <path d="M64 41.5 L68 41.5 L66 44.5Z" fill="#2275bd"/>
    <ellipse cx="67" cy="26.5" rx="13.5" ry="16.5" fill="#4fb3ff" stroke="#2275bd" stroke-width="2.4"/>
    <path d="M73 14.5 A13 16 0 0 1 69 41.5" fill="none" stroke="#2984cc" stroke-width="3.5" opacity=".35"/>
    <ellipse cx="61.5" cy="19.5" rx="3" ry="5.2" fill="#fff" opacity=".55" transform="rotate(20 61.5 19.5)"/>
    <path d="M48 36.5 L52 36.5 L50 39.5Z" fill="#d99000"/>
    <ellipse cx="50" cy="20.5" rx="13.5" ry="16.5" fill="#ffd23b" stroke="#d99000" stroke-width="2.4"/>
    <path d="M56 8.5 A13 16 0 0 1 52 35.5" fill="none" stroke="#e6a600" stroke-width="3.5" opacity=".35"/>
    <ellipse cx="44.5" cy="14" rx="3.2" ry="5.5" fill="#fff" opacity=".6" transform="rotate(20 44.5 14)"/>
    <path d="M16 15 L17.2 12 L18.4 15 L21.4 16.2 L18.4 17.4 L17.2 20.4 L16 17.4 L13 16.2Z" fill="#ffd23b"/>`,
};
export function deco(id) { return svg((DECO_ART[id] || DECO_ART.bench)(), { par: 'xMidYMax meet' }); }

export const iconMusic = (on = true) => svg(`
  <path d="M38 71 V23 L78 15 V63" fill="none" stroke="${on ? '#d6458c' : '#8f80ad'}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M38 35 L78 27" fill="none" stroke="${on ? '#ff7eb6' : '#b8acd1'}" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="27" cy="73" rx="13" ry="9.5" fill="${on ? '#ff88c4' : '#d2c7e6'}" stroke="${on ? '#d6458c' : '#8f80ad'}" stroke-width="3.8" transform="rotate(-12 27 73)"/>
  <ellipse cx="23.5" cy="70" rx="4" ry="2.2" fill="#fff" opacity=".55" transform="rotate(-18 23.5 70)"/>
  <ellipse cx="67" cy="65" rx="13" ry="9.5" fill="${on ? '#ff88c4' : '#d2c7e6'}" stroke="${on ? '#d6458c' : '#8f80ad'}" stroke-width="3.8" transform="rotate(-12 67 65)"/>
  <ellipse cx="63.5" cy="62" rx="4" ry="2.2" fill="#fff" opacity=".55" transform="rotate(-18 63.5 62)"/>
  ${on
    ? '<path d="M20 26 L21.5 22 L23 26 L27 27.5 L23 29 L21.5 33 L20 29 L16 27.5Z" fill="#ffd23b"/>'
    : '<path d="M14 14 L86 86" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M14 14 L86 86" stroke="#e24b8a" stroke-width="6.5" stroke-linecap="round"/>'}`);

// Bild aus einem Emoji (für Vokabeln, Möbel, Fundstücke …)
export const emoji = (e, size = 74, y = 54) => svg(`<text x="50" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="${size}" font-family="'Noto Color Emoji','Apple Color Emoji','Segoe UI Emoji',sans-serif">${e}</text>`);

// ---------- Häuschen (wächst mit dem Bau: Stufe 0 bis 5) ----------
export function homeStage(stage) {
  const s = stage;
  let b = `<ellipse cx="100" cy="148" rx="84" ry="13.5" fill="#82d15e" stroke="#56a83c" stroke-width="2.2"/>
    <ellipse cx="92" cy="145" rx="52" ry="6.5" fill="#a6e682" opacity=".6"/>
    <path d="M26 149 Q29 141 32 149 M168 148 Q171 140 174 148" stroke="#4d9c38" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  if (s === 0) {
    b += `<path d="M38 149 V100 M86 149 V100" stroke="#8a5628" stroke-width="6" stroke-linecap="round"/>
      <path d="M37 148 V102 M85 148 V102" stroke="#b87e42" stroke-width="2" stroke-linecap="round"/>
      <rect x="18" y="82" width="88" height="36" rx="6" fill="#fff6e6" stroke="#bf8643" stroke-width="3"/>
      <path d="M24 88 H100" stroke="#f3dcba" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="25" cy="89" r="1.8" fill="#a66e38"/><circle cx="99" cy="89" r="1.8" fill="#a66e38"/>
      <text x="62" y="98" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="12" fill="#6b3f1a">Hier baue</text>
      <text x="62" y="112" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="12" fill="#6b3f1a">ich! 🔨</text>`;
  }
  // Holzstapel liegt daneben, bis das Haus fertig ist
  if (s < 5) {
    const ox = s === 0 ? 0 : 22;
    b += [[120 + ox, 141], [134 + ox, 141], [148 + ox, 141], [127 + ox, 130], [141 + ox, 130], [134 + ox, 119]].map(([x, y]) => `
      <circle cx="${x}" cy="${y}" r="7.5" fill="#e6b77a" stroke="#8a5628" stroke-width="2.2"/>
      <circle cx="${x}" cy="${y}" r="3.4" fill="none" stroke="#b87e42" stroke-width="1.3"/>
      <circle cx="${x}" cy="${y}" r=".9" fill="#8a5628"/>`).join('');
  }
  if (s >= 1) {
    b += `<rect x="34" y="133" width="132" height="15" rx="3.5" fill="#c2bccf" stroke="#7c7391" stroke-width="2.6"/>
      <path d="M36 136 H164" stroke="#e4dff0" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M35 141 H165" stroke="#8e85a3" stroke-width="1.5"/>
      ${[50, 74, 98, 122, 146].map((x) => `<path d="M${x} 133 V141" stroke="#7c7391" stroke-width="1.6"/>`).join('')}
      ${[62, 86, 110, 134].map((x) => `<path d="M${x} 141 V148" stroke="#7c7391" stroke-width="1.6"/>`).join('')}`;
  }
  if (s >= 2) {
    b += `<rect x="44" y="72" width="112" height="62" rx="2" fill="#f0c386" stroke="#a66e38" stroke-width="3"/>
      <rect x="138" y="72" width="18" height="62" fill="rgba(140,80,30,.12)"/>
      ${[84, 96, 108, 120].map((y) => `<path d="M46 ${y} H154" stroke="#cfa065" stroke-width="2"/>`).join('')}
      <rect x="44" y="72" width="7" height="62" fill="#d9a366" stroke="#a66e38" stroke-width="2"/>
      <rect x="149" y="72" width="7" height="62" fill="#d9a366" stroke="#a66e38" stroke-width="2"/>`;
  }
  if (s >= 5) {
    b += `<circle cx="136" cy="27" r="4" fill="#fff" opacity=".88"/><circle cx="144" cy="22.5" r="4.5" fill="#fff" opacity=".75"/>
      <rect x="124" y="30" width="15" height="32" rx="1.5" fill="#d45246" stroke="#912920" stroke-width="2.4"/>
      <path d="M125 39 H138 M125 47 H138" stroke="#912920" stroke-width="1.4" opacity=".55"/>
      <rect x="121.5" y="28" width="20" height="5" rx="1.8" fill="#c7c0d2" stroke="#7c7391" stroke-width="1.8"/>`;
  }
  if (s >= 3) {
    b += `<path d="M31 76 L100 24 L169 76Z" fill="#ff685c" stroke="#c4382c" stroke-width="3" stroke-linejoin="round"/>
      <path d="M100 24 L169 76 H112Z" fill="rgba(160,30,25,.12)"/>
      <path d="M52 62 Q64 67 76 62 Q88 67 100 62 Q112 67 124 62 Q136 67 148 62" fill="none" stroke="#d94438" stroke-width="2"/>
      <path d="M68 48 Q80 53 92 48 Q104 53 116 48 Q128 53 136 48" fill="none" stroke="#d94438" stroke-width="2"/>
      <path d="M48 60 L92 29" stroke="#ffaaa0" stroke-width="3.2" stroke-linecap="round" opacity=".6"/>
      <circle cx="100" cy="23.5" r="3.2" fill="#ffd23b" stroke="#c98400" stroke-width="1.6"/>`;
  }
  if (s >= 4) {
    const winFill = s >= 5 ? '#fff0a8' : '#8fd4ff';
    b += `<rect x="83" y="131" width="34" height="6" rx="2.5" fill="#dfd9e8" stroke="#7c7391" stroke-width="1.8"/>
      <path d="M87 132 V102 Q100 89 113 102 V132Z" fill="#b07440" stroke="#6b3f1a" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M95 101 V131 M105 101 V131" stroke="#7a4c26" stroke-width="1.5" opacity=".5"/>
      <circle cx="107.5" cy="117" r="2.5" fill="#ffd23b" stroke="#b87700" stroke-width="1"/>`;
    b += [56, 124].map((x) => `
      ${s >= 5 ? `<rect x="${x - 5}" y="87" width="5" height="20" rx="1.5" fill="#62cc5c" stroke="#2f8f3a" stroke-width="1.6"/><rect x="${x + 20}" y="87" width="5" height="20" rx="1.5" fill="#62cc5c" stroke="#2f8f3a" stroke-width="1.6"/>` : ''}
      <rect x="${x}" y="87" width="20" height="20" rx="2.5" fill="${winFill}" stroke="#6b3f1a" stroke-width="2.4"/>
      <path d="M${x + 3} 102 L${x + 12} 91" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".65"/>
      <path d="M${x + 10} 87 V107 M${x} 97 H${x + 20}" stroke="#6b3f1a" stroke-width="2"/>`).join('');
  }
  if (s >= 5) {
    b += [56, 124].map((x) => `
      <rect x="${x - 3}" y="107" width="26" height="6.5" rx="2" fill="#a66e38" stroke="#6b3f1a" stroke-width="1.8"/>
      <path d="M${x + 2} 107 Q${x + 6} 101 ${x + 10} 107 Q${x + 14} 101 ${x + 18} 107" fill="#62cc5c"/>
      <circle cx="${x + 3}" cy="105" r="3.2" fill="#ff7eb6" stroke="#d6458c" stroke-width="1"/>
      <circle cx="${x + 10}" cy="103.5" r="3.4" fill="#ffd23b" stroke="#d99000" stroke-width="1"/>
      <circle cx="${x + 17}" cy="105" r="3.2" fill="#9b7bff" stroke="#6c4cd6" stroke-width="1"/>`).join('');
    b += `<path d="M100 88 C96.5 84.5 94 82 95.8 79.5 C97.5 77.8 99.3 78.5 100 80.3 C100.7 78.5 102.5 77.8 104.2 79.5 C106 82 103.5 84.5 100 88Z" fill="#ff6ca8" stroke="#c93674" stroke-width="1.3"/>
      <ellipse cx="96" cy="143" rx="6" ry="2.6" fill="#dfd9e8" stroke="#8e85a3" stroke-width="1.3"/>
      <ellipse cx="104" cy="149" rx="7" ry="2.8" fill="#dfd9e8" stroke="#8e85a3" stroke-width="1.3"/>
      <circle cx="44" cy="146" r="3" fill="#ff8cc6"/><circle cx="44" cy="146" r="1.2" fill="#ffd23b"/>
      <circle cx="156" cy="145" r="3" fill="#ffd23b"/><circle cx="156" cy="145" r="1.2" fill="#fff"/>`;
  }
  return svg(b, { vb: '0 0 200 165', par: 'xMidYMax meet' });
}

export const table = () => svg(`
  <ellipse cx="50" cy="89" rx="40" ry="4" fill="rgba(70,40,20,.14)"/>
  <path d="M26 48 V84 M74 48 V84" stroke="#7a4c26" stroke-width="4.5" stroke-linecap="round"/>
  <rect x="16" y="45" width="68" height="7" rx="2" fill="#bf864a" stroke="#7a4c26" stroke-width="2.2"/>
  <path d="M18 47 V88 M82 47 V88" stroke="#996132" stroke-width="6.5" stroke-linecap="round"/>
  <path d="M16.5 50 V85 M80.5 50 V85" stroke="#cfa065" stroke-width="1.8" stroke-linecap="round"/>
  <rect x="8" y="34" width="84" height="13" rx="4.5" fill="#e6b676" stroke="#8a5628" stroke-width="2.8"/>
  <path d="M14 38 H86" stroke="#fae0b8" stroke-width="2.4" stroke-linecap="round"/>
  <ellipse cx="36" cy="31" rx="12" ry="4.2" fill="#fff" stroke="#b9b0c9" stroke-width="2"/>
  <ellipse cx="36" cy="31" rx="7" ry="2" fill="none" stroke="#ff9ccb" stroke-width="1.2"/>
  <circle cx="62" cy="27" r="7" fill="#ff5a4e" stroke="#c4342a" stroke-width="2"/>
  <ellipse cx="59.5" cy="24.5" rx="2.2" ry="1.4" fill="#fff" opacity=".55" transform="rotate(-25 59.5 24.5)"/>
  <path d="M62 20 Q64 16 67 16" stroke="#6b401e" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  <path d="M63 19 Q69 16 71 20 Q67 22 63 19Z" fill="#62cc5c" stroke="#2f8f3a" stroke-width="1"/>
  <rect x="74" y="25" width="9" height="9" rx="2.5" fill="#c7b2ff" stroke="#7356e0" stroke-width="1.8"/>
  <path d="M83 27.5 Q87 27.5 87 30 Q87 32.5 83 32.5" fill="none" stroke="#7356e0" stroke-width="1.6"/>`);

export const rug = () => svg(`
  <ellipse cx="50" cy="54" rx="48" ry="21" fill="rgba(90,40,65,.12)"/>
  <ellipse cx="50" cy="50" rx="47" ry="20.5" fill="#ff96c9" stroke="#d94b8f" stroke-width="2.8"/>
  <ellipse cx="50" cy="50" rx="39" ry="15.5" fill="#ffc4e1"/>
  <ellipse cx="50" cy="50" rx="33.5" ry="12.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-dasharray="5 4"/>
  <ellipse cx="50" cy="50" rx="22" ry="7.8" fill="#ffdced" stroke="#ff96c9" stroke-width="1.4"/>`, { par: 'none' });

// Möbel mit eigener Zeichnung
export const ceilingLamp = () => svg(`
  <path d="M24 91 L12 106 Q50 110 88 106 L76 91Z" fill="#fff5a0" opacity=".32"/>
  <ellipse cx="50" cy="99" rx="24" ry="6.5" fill="#fff6b3" opacity=".55"/>
  <path d="M50 4 V54" stroke="#8a7a96" stroke-width="3"/>
  <path d="M39 0 H61 Q61 7 50 7 Q39 7 39 0Z" fill="#d49c60" stroke="#8a5628" stroke-width="2"/>
  <rect x="43" y="51" width="14" height="7" rx="2.5" fill="#d49c60" stroke="#8a5628" stroke-width="2"/>
  <ellipse cx="50" cy="93" rx="9.5" ry="5" fill="#fffbe0" stroke="#e6b022" stroke-width="1.6"/>
  <path d="M22 90 L33 56 H67 L78 90 Q69 95 60 90 Q50 95 40 90 Q31 95 22 90Z" fill="#ffd23b" stroke="#d99000" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M58 56 H67 L78 90 Q69 94 61 90Z" fill="rgba(200,120,0,.15)"/>
  <path d="M36 62 L29 84" stroke="#fff8c4" stroke-width="3" stroke-linecap="round" opacity=".7"/>
  <path d="M44 56 L40 90 M56 56 L60 90" stroke="#e6a600" stroke-width="1.6" opacity=".6"/>`, { vb: '0 0 100 112', par: 'xMidYMin meet' });

export const shelf = () => svg(`
  <path d="M14 73 Q16 86 24 88 L22 73Z M86 73 Q84 86 76 88 L78 73Z" fill="#8a5628" stroke="#5e391b" stroke-width="2" stroke-linejoin="round"/>
  ${[
    ['#ff7eb6', '#d6458c', 10, 40], ['#4fb3ff', '#2275bd', 21, 46],
    ['#ffd23b', '#d99000', 32, 38], ['#62cc5c', '#2f8f3a', 43, 44],
    ['#9b7bff', '#6c4cd6', 54, 41],
  ].map(([c, o, x, h]) => `<rect x="${x}" y="${66 - h}" width="10.5" height="${h}" rx="2" fill="${c}" stroke="${o}" stroke-width="2"/>
    <path d="M${x + 2.2} ${72 - h} H${x + 8.3} M${x + 2.2} ${61} H${x + 8.3}" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".65"/>`).join('')}
  <path d="M66 66 L74 28 L84 30 L76 66Z" fill="#ff9a2e" stroke="#cf6912" stroke-width="2" stroke-linejoin="round"/>
  <path d="M74.5 34 L81 35.5" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".65"/>
  <path d="M84 56 H94 L92 66 H86Z" fill="#e68a6a" stroke="#b05638" stroke-width="1.8" stroke-linejoin="round"/>
  <ellipse cx="89" cy="52" rx="4.5" ry="5.5" fill="#62cc5c" stroke="#2f8f3a" stroke-width="1.6"/>
  <circle cx="89" cy="46.5" r="2.2" fill="#ff7eb6"/>
  <rect x="4" y="65" width="92" height="9" rx="2.8" fill="#b87c44" stroke="#6b3f1a" stroke-width="2.4"/>
  <path d="M7 68 H93" stroke="#e6b676" stroke-width="2" stroke-linecap="round"/>`);

export const tvStand = () => svg(`
  <ellipse cx="50" cy="97" rx="42" ry="3.5" fill="rgba(70,40,20,.14)"/>
  <path d="M18 93 V97 M82 93 V97" stroke="#7a4c26" stroke-width="5" stroke-linecap="round"/>
  <rect x="10" y="73" width="80" height="22" rx="4" fill="#dfad6e" stroke="#8a5628" stroke-width="2.6"/>
  <path d="M14 76 H86" stroke="#fae0b8" stroke-width="2" stroke-linecap="round"/>
  <rect x="15" y="78" width="24" height="13" rx="2" fill="#cfa065" stroke="#8a5628" stroke-width="1.5"/>
  <rect x="61" y="78" width="24" height="13" rx="2" fill="#cfa065" stroke="#8a5628" stroke-width="1.5"/>
  <rect x="42" y="79" width="16" height="11" rx="2" fill="#7a4c26"/>
  <circle cx="35" cy="84.5" r="1.8" fill="#ffd23b"/><circle cx="65" cy="84.5" r="1.8" fill="#ffd23b"/>
  <rect x="43" y="67" width="14" height="7" rx="1.5" fill="#3a2a35"/>
  <rect x="15" y="20" width="70" height="48" rx="6.5" fill="#473542" stroke="#261b24" stroke-width="2.8"/>
  <rect x="21" y="26" width="58" height="36" rx="3.5" fill="#8fd4ff"/>
  <circle cx="66" cy="36" r="5" fill="#ffd23b"/>
  <path d="M30 35 Q33 31 37 33 Q40 31 42 35 Q43 38 39 38 H31 Q29 38 30 35Z" fill="#fff" opacity=".9"/>
  <path d="M21 54 Q36 41 52 50 T79 47 V62 H21Z" fill="#62cc5c"/>
  <path d="M21 58 Q42 49 62 56 T79 54 V62 H21Z" fill="#4bb546"/>
  <path d="M25 46 L39 29" stroke="#fff" stroke-width="3.2" stroke-linecap="round" opacity=".32"/>
  <circle cx="76" cy="65" r="1.4" fill="#62cc5c"/>`);

// ⛴️ Emmis Schiff – Rumpf- und Schornsteinfarbe frei wählbar
export function shipInner({ hull = '#ff5a5a', hullO = '#c9443a', funnel = '#ffd23b', name = 'EMMI', flags = true } = {}) {
  const fun = funnel === 'rainbow'
    ? ['#ff5a5a', '#ff9a2e', '#ffd23b', '#62cc5c', '#4fb3ff', '#9b7bff'].map((c, i) => `<rect x="99" y="${14 + i * 4}" width="16" height="4" fill="${c}"/>`).join('')
    : `<rect x="99" y="14" width="16" height="24" fill="${funnel}"/>`;
  return `
    <ellipse cx="80" cy="93" rx="70" ry="5" fill="rgba(0,60,120,.16)"/>
    <circle cx="114" cy="7.5" r="3.6" fill="#fff" opacity=".88"/><circle cx="122" cy="5.5" r="4.8" fill="#fff" opacity=".76"/><circle cx="131" cy="7" r="3.2" fill="#fff" opacity=".62"/>
    ${fun}
    <rect x="109" y="14" width="6" height="24" fill="rgba(40,20,35,.16)"/>
    <rect x="101" y="14" width="3" height="24" fill="#fff" opacity=".3"/>
    <rect x="99" y="14" width="16" height="24" fill="none" stroke="${INK}" stroke-opacity=".3" stroke-width="2"/>
    <rect x="96.5" y="10" width="21" height="6" rx="2.2" fill="#3a2a35"/>
    <path d="M99 12.2 H115" stroke="#6c5866" stroke-width="1.2" stroke-linecap="round"/>
    <rect x="52" y="24" width="56" height="18" rx="5" fill="#fff" stroke="#b9b0c9" stroke-width="2.2"/>
    <rect x="53" y="38" width="54" height="4" rx="2" fill="#e6e0f0"/>
    ${[60, 72, 84, 96].map((x) => `<rect x="${x - 4}" y="28.5" width="8" height="7.5" rx="2" fill="#7cc8ff" stroke="#3688cf" stroke-width="1.4"/>
      <path d="M${x - 2} 33.5 L${x + 1.5} 30" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".7"/>`).join('')}
    <rect x="33" y="40" width="98" height="20" rx="5" fill="#fff" stroke="#b9b0c9" stroke-width="2.2"/>
    <rect x="34" y="55" width="96" height="4.5" rx="2" fill="#e6e0f0"/>
    ${[44, 56, 68, 80, 92, 104].map((x) => `<circle cx="${x}" cy="49.5" r="3.6" fill="#7cc8ff" stroke="#3688cf" stroke-width="1.4"/>
      <circle cx="${x - 1}" cy="48.5" r="1.1" fill="#fff" opacity=".75"/>`).join('')}
    <circle cx="119" cy="49.5" r="4.6" fill="#fff" stroke="#ff5a5a" stroke-width="2.2"/>
    <path d="M29 40 V21" stroke="#6b5666" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="29" cy="20" r="1.8" fill="#ffd23b"/>
    <path d="M29 21 L44 25.5 L29 30Z" fill="#ff7eb6" stroke="#d6458c" stroke-width="1.4" stroke-linejoin="round"/>
    ${flags ? `<path d="M10 58 Q40 30 54 24 M108 24 Q132 36 150 58" stroke="#8a7a90" stroke-width="1.2" fill="none"/>
      ${[[16, 50, '#ff5a5a'], [24, 43, '#ffd23b'], [33, 36, '#4fb3ff'], [42, 30, '#62cc5c'], [118, 30, '#ff7eb6'], [127, 36, '#9b7bff'], [136, 43, '#ffd23b'], [144, 51, '#4fb3ff']].map(([x, y, c]) => `<path d="M${x - 3.2} ${y} L${x + 3.2} ${y} L${x} ${y + 6.5}Z" fill="${c}" stroke="rgba(58,42,53,.2)" stroke-width=".7"/>`).join('')}` : ''}
    <path d="M6 58 H154 L141 86 Q80 94.5 19 86Z" fill="${hull}" stroke="${hullO}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M15 78 Q80 86.5 145 78 L141 86 Q80 94.5 19 86Z" fill="rgba(40,20,35,.15)"/>
    <path d="M11 65.5 H149" stroke="#fff" stroke-width="3.2" stroke-linecap="round" opacity=".9"/>
    <circle cx="25" cy="74" r="3.2" fill="#fff" stroke="${hullO}" stroke-width="1.3"/><circle cx="135" cy="74" r="3.2" fill="#fff" stroke="${hullO}" stroke-width="1.3"/>
    <text x="80" y="81.5" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff" stroke="rgba(58,42,53,.32)" stroke-width="2.2" paint-order="stroke" font-family="Nunito, sans-serif" letter-spacing="2">${name}</text>
    <path d="M18 91 Q34 88 50 91 T82 91 T114 91 T142 91" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".75"/>`;
}
export const ship = (o) => svg(shipInner(o), { vb: '0 0 160 100', par: 'xMidYMax meet' });

// Möwe (Begleiter)
const gull = () => `
  <ellipse cx="50" cy="66" rx="22" ry="15" fill="#fff" stroke="#c9c2d6" stroke-width="2.4"/>
  <path d="M34 60 Q22 46 10 54 Q24 58 34 70Z" fill="#c3c7d4" stroke="#9aa0b0" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="66" cy="50" r="12" fill="#fff" stroke="#c9c2d6" stroke-width="2.4"/>
  <path d="M76 50 L90 53 L76 56Z" fill="#ffb02e" stroke="#e6a100" stroke-width="1.4" stroke-linejoin="round"/>
  <circle cx="69" cy="47" r="2.2" fill="${INK}"/><circle cx="69.7" cy="46.3" r=".7" fill="#fff"/>
  <path d="M44 80 V88 M56 80 V88" stroke="#ffb02e" stroke-width="2.6" stroke-linecap="round"/>`;

// 🐾 Begleiter an Emmis Seite
const PET_ART = {
  kitten: () => thing('cat'), puppy: () => thing('dog'), bunny: () => animal('bunny'), chick: () => animal('chicken'),
  hedgehog: () => animal('hedgehog'), bird: () => thing('bird'),
  gull: () => svg(gull()), dolphin: () => emoji('🐬', 80, 56), seal: () => emoji('🦭', 80, 56),
  panda: () => emoji('🐼', 80, 56), unicorn: () => emoji('🦄', 80, 56), dragon: () => emoji('🐉', 80, 56), fox: () => emoji('🦊', 80, 56),
};
export function pet(id) { return PET_ART[id] ? PET_ART[id]() : ''; }
