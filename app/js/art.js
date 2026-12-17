// Bilderbuchmotive und dynamische SVGs für Spielfiguren und Aufgaben.
const INK = '#3a2a35';

export const svg = (body, { vb = '0 0 100 100', par = 'xMidYMid meet', cls = '' } = {}) =>
  `<svg viewBox="${vb}" preserveAspectRatio="${par}" class="${cls}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;

// Kleine Einzelbilder im HTML. Eingebettete SVG-Motive behalten ihre Vektorzeichnung.
export function book(id, cls = '') {
  return `<img class="book-art ${cls}" src="book/${encodeURIComponent(id)}.webp" alt="" draggable="false">`;
}

// Niedliches Gesicht
export function face(x, y, s = 1, { mouth = true, eye = INK } = {}) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <g class="eyes">
    <ellipse cx="-7" cy="0" rx="2.9" ry="3.5" fill="${eye}"/>
    <ellipse cx="7" cy="0" rx="2.9" ry="3.5" fill="${eye}"/>
    <circle cx="-7.85" cy="-1.35" r="1.15" fill="#fff"/>
    <circle cx="6.15" cy="-1.35" r="1.15" fill="#fff"/>
    <circle cx="-6.05" cy="1.25" r=".55" fill="#fff" opacity=".78"/><circle cx="7.95" cy="1.25" r=".55" fill="#fff" opacity=".78"/></g>
    ${mouth ? `<path d="M-3.2 4.1 Q0 7.7 3.2 4.1" stroke="${eye}" stroke-width="1.8" fill="none" stroke-linecap="round"/>` : ''}
    <ellipse cx="-11.5" cy="4.4" rx="3.5" ry="2.1" fill="#ff7aa8" opacity=".48"/>
    <ellipse cx="-11.5" cy="4.4" rx="1.8" ry="1.05" fill="#ff5c96" opacity=".32"/>
    <ellipse cx="11.5" cy="4.4" rx="3.5" ry="2.1" fill="#ff7aa8" opacity=".48"/>
    <ellipse cx="11.5" cy="4.4" rx="1.8" ry="1.05" fill="#ff5c96" opacity=".32"/>
  </g>`;
}

const LEAF = 'fill="#62cc5c" stroke="#2f8f3a" stroke-width="2.2" stroke-linejoin="round"';
const LEAF_D = 'fill="#45b248" stroke="#2a7f34" stroke-width="2.2" stroke-linejoin="round"';

// ---------- Pflanzen ----------
const PLANT_ART = {
  carrot: () => `
    <path d="M47 36 C38 25 27 22 22 26 C29 29 37 33 45 38Z" ${LEAF_D}/>
    <path d="M53 36 C62 25 73 22 78 26 C71 29 63 33 55 38Z" ${LEAF_D}/>
    <path d="M49 35 C42 20 35 12 29 14 C33 21 39 29 46 37Z" ${LEAF}/>
    <path d="M50 35 C47 19 50 8 55 7 C57 16 55 26 52 36Z" ${LEAF}/>
    <path d="M52 36 C60 22 68 15 73 18 C67 24 60 30 54 37Z" ${LEAF}/>
    <path d="M47 33 Q40 23 34 17 M51 33 Q52 21 54 12 M54 33 Q61 25 68 20" stroke="#a2ee92" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <path d="M31 44 C31 32 44 31 50 34 C56 31 69 32 69 44 C68 62 59 83 53 92 C51.5 94.5 48.5 94.5 47 92 C41 83 32 62 31 44Z" fill="#ff9432" stroke="#cc5814" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M62 36 C67 39 67.5 45 66.5 52 C64 68 57 83 51.5 91.5 C50.5 92.5 49 92 49.5 90 C55 80 60 64 61 48 C61.5 42 61 38 62 36Z" fill="#e86f18" opacity=".55"/>
    <path d="M36 45 C36 39 40 36 44 37" stroke="#ffd490" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".78"/>
    <circle cx="37" cy="53" r="1.7" fill="#fff" opacity=".48"/>
    <path d="M38 64 Q43 66 47 64 M52 72 Q56 74 60 72 M43 80 Q47 82 51 80 M49 87 Q52 88 54 87" stroke="#cc5814" stroke-width="2" fill="none" stroke-linecap="round" opacity=".72"/>
    ${face(50, 51, 0.9)}`,
  tomato: () => `
    <path d="M50 42 C38 37 22 44 21 63 C20 82 34 93 50 93 C66 93 80 82 79 63 C78 44 62 37 50 42Z" fill="#ff5447" stroke="#c82e26" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M74 52 C77 62 76 76 66 85 C57 92 43 92 34 88 C48 91 64 85 70 72 C73 65 74 58 74 52Z" fill="#db2c24" opacity=".48"/>
    <path d="M30 57 C30 49 36 45 42 45" stroke="#ff9a8f" stroke-width="4" fill="none" stroke-linecap="round" opacity=".68"/>
    <ellipse cx="34" cy="51" rx="4.6" ry="2.5" fill="#fff" opacity=".55" transform="rotate(-32 34 51)"/>
    <circle cx="29" cy="59" r="1.7" fill="#fff" opacity=".48"/>
    <path d="M50 40 Q49 31 54 26" stroke="#2d8736" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M50 38 Q49.5 32 53.5 27.5" stroke="#62cc5c" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M50 39 Q40 31 35 35 Q41 40 48 41Z M50 39 Q60 31 65 35 Q59 40 52 41Z" ${LEAF_D}/>
    <path d="M50 38 C43 37 36 40 32 46 C38 45 43 44 47 43 C47 47 48.5 51 50 53 C51.5 51 53 47 53 43 C57 44 62 45 68 46 C64 40 57 37 50 38Z" ${LEAF}/>
    ${face(50, 66, 0.96)}`,
  strawberry: () => `
    <path d="M50 94 C32 85 23 66 25 52 C27 40 39 37 50 41 C61 37 73 40 75 52 C77 66 68 85 50 94Z" fill="#ff4d6b" stroke="#c92648" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M72 52 C74 66 66 82 50 92 C45 90 42 88 45 87 C59 82 67 69 68 55 C68.5 52 70.5 50 72 52Z" fill="#d9294b" opacity=".5"/>
    <ellipse cx="35" cy="50" rx="4.5" ry="2.5" fill="#fff" opacity=".45" transform="rotate(-35 35 50)"/>
    <circle cx="31" cy="57" r="1.5" fill="#fff" opacity=".42"/>
    ${[[32, 54, -18], [68, 54, 18], [30, 66, -14], [70, 66, 14], [37, 78, -10], [63, 78, 10], [50, 81, 0], [44, 87, -6], [56, 87, 6]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="1.6" ry="2.5" fill="#ffe680" transform="rotate(${a} ${x} ${y})"/>`).join('')}
    <path d="M50 38 Q50 30 53 26" stroke="#2d8736" stroke-width="3.6" fill="none" stroke-linecap="round"/>
    <path d="M50 40 Q38 30 33 35 Q39 40 48 42Z M50 40 Q62 30 67 35 Q61 40 52 42Z" ${LEAF_D}/>
    <path d="M50 37 C43 35 35 37 31 44 C38 43 43 43 46 42 C46 46 48 49 50 50 C52 49 54 46 54 42 C57 43 62 43 69 44 C65 37 57 35 50 37Z" ${LEAF}/>
    ${face(50, 61, 0.9)}`,
  pumpkin: () => `
    <path d="M44 37 C36 30 28 33 30 38 C32 41 37 39 36 35" stroke="#45b248" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <path d="M46 43 Q45 27 56 22 Q60 21 61 25 Q54 29 54 43Z" fill="#7c9e34" stroke="#4f6b1b" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M55 34 C64 24 76 24 80 32 C74 39 62 39 55 34Z" ${LEAF}/>
    <path d="M58 34 Q67 31 75 32" stroke="#a2ee92" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <ellipse cx="27" cy="67" rx="14" ry="22" fill="#f08322" stroke="#c75b0e" stroke-width="2.5"/>
    <ellipse cx="73" cy="67" rx="14" ry="22" fill="#e67617" stroke="#c75b0e" stroke-width="2.5"/>
    <ellipse cx="37" cy="67" rx="15" ry="24" fill="#ff9a2e" stroke="#c75b0e" stroke-width="2.5"/>
    <ellipse cx="63" cy="67" rx="15" ry="24" fill="#f58b22" stroke="#c75b0e" stroke-width="2.5"/>
    <ellipse cx="50" cy="67" rx="16.5" ry="26" fill="#ffaf45" stroke="#c75b0e" stroke-width="2.6"/>
    <path d="M36 78 C41 89 59 89 64 78 C61 90 39 90 36 78Z" fill="#e07414" opacity=".45"/>
    <path d="M21 56 Q22 49 27 48 M33 52 Q36 47 41 47 M43 49 Q47 45 52 46" stroke="#ffe09e" stroke-width="3" fill="none" stroke-linecap="round" opacity=".68"/>
    <circle cx="40" cy="54" r="1.5" fill="#fff" opacity=".45"/>
    ${face(50, 66, 0.96)}`,
  sunflower: () => `
    <path d="M50 95 Q48 74 50 50" stroke="#2d8736" stroke-width="7.6" fill="none" stroke-linecap="round"/>
    <path d="M50 95 Q48 74 50 50" stroke="#52bd50" stroke-width="3.6" fill="none" stroke-linecap="round"/>
    <path d="M49 82 C36 70 25 71 24 78 C31 87 42 87 49 82Z" ${LEAF}/>
    <path d="M46 82 Q36 78 29 77" stroke="#a2ee92" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <path d="M50 74 C63 62 74 63 75 70 C68 79 57 79 50 74Z" ${LEAF}/>
    <path d="M53 74 Q63 70 70 69" stroke="#a2ee92" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    ${Array.from({ length: 12 }, (_, i) => `<path d="M50 9 C55 15 55 24 50 28 C45 24 45 15 50 9Z" fill="#ffb824" stroke="#d98400" stroke-width="1.9" stroke-linejoin="round" transform="rotate(${i * 30 + 15} 50 36)"/>`).join('')}
    ${Array.from({ length: 12 }, (_, i) => `<path d="M50 7 C56 14 56 24 50 28 C44 24 44 14 50 7Z" fill="#ffd83d" stroke="#e09600" stroke-width="2" stroke-linejoin="round" transform="rotate(${i * 30} 50 36)"/>`).join('')}
    <circle cx="50" cy="36" r="15" fill="#a8682c" stroke="#78461a" stroke-width="2.5"/>
    <circle cx="49" cy="35" r="11.5" fill="#c48341" opacity=".88"/>
    <circle cx="50" cy="36" r="12.6" fill="none" stroke="#854f1e" stroke-width="1.5" stroke-dasharray="1.8 3.6" stroke-linecap="round" opacity=".6"/>
    ${face(50, 36, 0.78)}`,
  radish: () => `
    <path d="M50 45 C44 29 45 13 50 11 C55 13 56 29 50 45Z" ${LEAF_D}/>
    <path d="M48 46 C34 36 25 22 33 14 C42 14 48 29 48 46Z" ${LEAF}/>
    <path d="M46 42 Q38 30 35 19" stroke="#a2ee92" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <path d="M52 46 C66 36 75 22 67 14 C58 14 52 29 52 46Z" ${LEAF}/>
    <path d="M54 42 Q62 30 65 19" stroke="#a2ee92" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <path d="M50 84 Q53 90 48 95" stroke="#e3b8c8" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <path d="M50 43 C65 43 74 52 73 65 C72 78 60 87 50 87 C40 87 28 78 27 65 C26 52 35 43 50 43Z" fill="#ff4d94"/>
    <path d="M30 72 Q50 78 70 72 C65 81 56 86 50 86 C44 86 35 81 30 72Z" fill="#ff9cc4"/>
    <path d="M35 77 Q50 82 65 77 C60 84 54 86 50 86 C46 86 40 84 35 77Z" fill="#fff2f7"/>
    <path d="M68 53 C72 62 70 72 63 79 C67 71 68 61 66 53Z" fill="#cf236b" opacity=".32"/>
    <path d="M50 43 C65 43 74 52 73 65 C72 78 60 87 50 87 C40 87 28 78 27 65 C26 52 35 43 50 43Z" fill="none" stroke="#c7256c" stroke-width="2.6" stroke-linejoin="round"/>
    <ellipse cx="37" cy="53" rx="4.6" ry="2.5" fill="#fff" opacity=".48" transform="rotate(-35 37 53)"/>
    <circle cx="33" cy="60" r="1.5" fill="#fff" opacity=".4"/>
    ${face(50, 61, 0.9)}`,
};

export function plant(type) {
  return svg((PLANT_ART[type] || PLANT_ART.carrot)(), { par: 'xMidYMax meet' });
}

// Jeder Gießschritt verändert die Pflanze. Die Wurzeln bleiben am selben Ort.
function blossom(x, y, color, size = 1) {
  return `<g transform="translate(${x} ${y}) scale(${size})">
    ${Array.from({ length: 5 }, (_, i) => `<ellipse cy="-8" rx="6" ry="8" fill="${color}" stroke="#c38b54" stroke-width="1.5" transform="rotate(${i * 72})"/>`).join('')}
    <circle r="5" fill="#ffd23b" stroke="#df8b12" stroke-width="1.5"/>
  </g>`;
}

const YOUNG = {
  carrot: (p) => `
    ${[-41, 0, 41].map((angle) => `<g transform="rotate(${angle} 50 91)">
      <path d="M50 92 V39 M50 74 L36 61 M50 63 L39 51 M50 51 L43 42 M50 74 L64 61 M50 63 L61 51 M50 51 L57 42"
        fill="none" stroke="#2d8736" stroke-width="7" stroke-linecap="round"/>
      <path d="M50 86 V39 M50 74 L36 61 M50 63 L39 51 M50 51 L43 42 M50 74 L64 61 M50 63 L61 51 M50 51 L57 42"
        fill="none" stroke="#87dd63" stroke-width="3" stroke-linecap="round"/>
    </g>`).join('')}
    ${p ? '<path d="M33 92 Q34 69 50 74 Q66 69 67 92Z" fill="#ff9935" stroke="#bc5f20" stroke-width="3"/><path d="M38 85 H48" stroke="#ffd28c" stroke-width="3"/>' : ''}`,
  radish: (p) => `
    ${[-50, 0, 50].map((angle) => `<g transform="rotate(${angle} 50 88)">
      <path d="M50 92 C52 80 28 62 39 52 C32 31 68 31 61 52 C72 62 48 80 50 92Z" ${LEAF}/>
      <path d="M50 85 V47 M50 66 L42 58 M50 60 L57 53" fill="none" stroke="#288642" stroke-width="3"/>
    </g>`).join('')}
    ${p ? '<path d="M29 91 C29 67 71 67 71 91Z" fill="#fb537a" stroke="#ba3358" stroke-width="3"/><ellipse cx="42" cy="80" rx="5" ry="3" fill="#ffb5ce"/>' : ''}`,
  strawberry: (p) => `
    <path d="M50 91 Q37 59 32 44 M50 91 Q52 50 70 33" stroke="#31873e" stroke-width="5" fill="none"/>
    ${[-60, -8, 55].map((angle) => `<g transform="rotate(${angle} 50 90)">
      <path d="M50 90 Q33 81 35 67 L39 68 Q35 53 46 56 L50 49 L55 56 Q66 53 61 68 L65 67 Q67 81 50 90Z" ${LEAF_D}/>
      <path d="M50 86 V59 M50 78 L41 69 M50 74 L58 65" fill="none" stroke="#a8e686" stroke-width="2"/>
    </g>`).join('')}
    ${p ? blossom(32, 44, '#fffdf8') : '<ellipse cx="32" cy="44" rx="7" ry="10" ' + LEAF + '/>'}
    ${p > .5 ? blossom(70, 33, '#fffdf8', 1.2) : '<ellipse cx="70" cy="33" rx="8" ry="11" ' + LEAF + '/>'}`,
  sunflower: (p) => `
    <path d="M50 92 Q46 75 50 40" stroke="#348942" stroke-width="7" fill="none"/>
    <path d="M49 78 Q10 83 11 54 Q38 47 49 78Z M50 63 Q84 66 87 39 Q60 34 50 63Z" ${LEAF}/>
    <path d="M46 76 L20 60 M54 60 L79 45" stroke="#358b45" stroke-width="2.5"/>
    <g transform="translate(50 34) scale(${.44 + p})">
      <path d="M0 -21 Q22 -7 10 10 H-10 Q-22 -7 0 -21Z" fill="${p > .5 ? '#ffcc31' : '#cce875'}" stroke="#8b922a" stroke-width="2.5"/>
      <path d="M0 13 Q-16 13 -17 -7 L-5 2 L0 -9 L5 2 L17 -7 Q16 13 0 13Z" ${LEAF_D}/>
    </g>`,
  tomato: (p) => `
    <path d="M50 92 Q57 69 39 39 M48 59 Q72 32 77 57" fill="none" stroke="#378739" stroke-width="5"/>
    <path d="M49 73 L23 74 L26 68 L9 55 L30 55 L31 49Z M44 45 L50 20 L55 25 L71 14 L64 35 L58 34Z" ${LEAF_D}/>
    ${p ? blossom(37, 38, '#ffe464', .8) : '<ellipse cx="37" cy="38" rx="7" ry="9" ' + LEAF + '/>'}
    ${p > .5 ? '<circle cx="77" cy="66" r="15" fill="#c4db57" stroke="#629c31" stroke-width="3"/><path d="M64 54 L77 49 L90 54 L80 55 L77 61 L73 55Z" ' + LEAF_D + '/>' : blossom(77, 57, '#ffdc50', .6)}`,
  pumpkin: (p) => `
    <path d="M50 92 C40 60 17 89 9 63 C4 45 29 44 24 57 Q21 65 15 57 M50 90 Q34 51 60 34" stroke="#368743" stroke-width="5" fill="none"/>
    <path d="M44 69 Q18 64 16 34 L30 36 L36 20 L45 35 L57 34Z M48 74 Q65 40 95 56 L89 66 L95 73 Q78 86 48 74Z" ${LEAF}/>
    ${p > .2 ? blossom(65, 33, '#ffbf40', .95) : ''}
    ${p > .4 ? `<g transform="translate(45 78) scale(${p})" stroke="#8d7133" stroke-width="3" fill="${p > .7 ? '#ffac3a' : '#afd261'}">
      <ellipse cx="-14" rx="19" ry="17"/><ellipse cx="14" rx="19" ry="17"/><ellipse rx="15" ry="20"/>
    </g>` : ''}`,
};

export function sprout(type, progress) {
  const size = .53 + progress * .65;
  return svg(`
    <ellipse cx="50" cy="93" rx="19" ry="4.5" fill="#8c5a37" stroke="#633c22" stroke-width="2"/>
    <g transform="translate(50 92) scale(${size}) translate(-50 -92)">${YOUNG[type](progress)}</g>
    <path d="M34 94 Q50 88 66 94" stroke="#b37c54" stroke-width="3" fill="none" stroke-linecap="round"/>`, { par: 'xMidYMax meet' });
}

// ---------- Tiere ----------
function spikes(cx, cy, rx, ry, n) {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2;
    const k = i % 2 ? 0.82 : 1.07;
    pts.push(`${(cx + Math.cos(a) * rx * k).toFixed(1)},${(cy + Math.sin(a) * ry * k).toFixed(1)}`);
  }
  return pts.join(' ');
}

const ANIMAL_ART = {
  chicken: () => `
    <path d="M42 82 L41 93 M36 93 L41 91 L46 93 M41 91 L41 94.5 M58 82 L59 93 M54 93 L59 91 L64 93 M59 91 L59 94.5" stroke="#f08c1e" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="peck">
    <path d="M25 56 C12 56 11 70 19 74 C22 75 26 73 29 68Z" fill="#f7efe6" stroke="#c7b6a6" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M17 65 Q20 68 24 67" stroke="#dfd2c3" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M75 56 C88 56 89 70 81 74 C78 75 74 73 71 68Z" fill="#efe4d7" stroke="#c7b6a6" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M83 65 Q80 68 76 67" stroke="#d4c4b2" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M50 34 C65 34 75 45 77 60 C79 76 67 86 50 86 C33 86 21 76 23 60 C25 45 35 34 50 34Z" fill="#fffdf9" stroke="#c7b6a6" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M74 58 C76 72 66 84 50 84.5 C39 84.5 31 81 28 76 C37 81 56 82 67 72 C72 67 74 62 74 58Z" fill="#f0e5d8" opacity=".75"/>
    <ellipse cx="36" cy="46" rx="5" ry="2.8" fill="#fff" opacity=".8" transform="rotate(-30 36 46)"/>
    <path d="M42 76 Q46 79 50 76 Q54 79 58 76" stroke="#ded2c5" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M40 36 C37 28 43 24 46 28 C46 19 54 19 54 27 C57 22 63 26 60 35 C56 37 44 37 40 36Z" fill="#ff4f5a" stroke="#cc2a38" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="49" cy="25" r="1.4" fill="#ff9ca3" opacity=".8"/>
    ${face(50, 53, 0.85, { mouth: false })}
    <path d="M47 66 C46 71 49 73 50 71 C51 73 54 71 53 66Z" fill="#ff4f5a" stroke="#cc2a38" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M44 60 Q50 57 56 60 L50 67Z" fill="#ffb82e" stroke="#d97c00" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M46 61 Q50 62.5 54 61" stroke="#e08800" stroke-width="1.2" fill="none" stroke-linecap="round"/></g>`,
  bunny: () => `
    <g class="ear-up">
    <g transform="rotate(-10 39 36)"><ellipse cx="39" cy="21" rx="7.5" ry="17.5" fill="#fffdff" stroke="#c2b5d1" stroke-width="2.4"/><ellipse cx="39" cy="22" rx="3.8" ry="12" fill="#ffc2d8"/><ellipse cx="39.6" cy="24" rx="2.1" ry="8" fill="#ffa3c4" opacity=".6"/></g></g>
    <g class="ear-flop">
    <path d="M57 35 C57 21 60 11 67 11 C74 11 80 21 76 30 C74 34 70 33 68 29 C67 34 62 37 57 35Z" fill="#fffdff" stroke="#c2b5d1" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M60 32 C60 22 62 15 66 15 C70 15 73 21 71 26 C68 25 65 29 60 32Z" fill="#ffc2d8"/></g>
    <circle cx="72" cy="79" r="5.5" fill="#fffdff" stroke="#c2b5d1" stroke-width="2.2"/><circle cx="76" cy="82" r="4.5" fill="#fffdff" stroke="#c2b5d1" stroke-width="2.2"/><circle cx="73" cy="81" r="4.8" fill="#fffdff"/>
    <ellipse cx="50" cy="78" rx="22" ry="15" fill="#fffdff" stroke="#c2b5d1" stroke-width="2.5"/>
    <path d="M68 70 C72 78 66 89 52 91.5 C44 92 38 90 36 88 C50 89 63 84 67 74Z" fill="#ece4f4" opacity=".8"/>
    <ellipse cx="50" cy="80" rx="12" ry="9" fill="#fff3f8"/>
    <ellipse cx="37" cy="91" rx="8.5" ry="4.5" fill="#fffdff" stroke="#c2b5d1" stroke-width="2.2"/><ellipse cx="36" cy="91.5" rx="3.5" ry="1.8" fill="#ffc2d8"/>
    <ellipse cx="63" cy="91" rx="8.5" ry="4.5" fill="#fffdff" stroke="#c2b5d1" stroke-width="2.2"/><ellipse cx="64" cy="91.5" rx="3.5" ry="1.8" fill="#ffc2d8"/>
    <ellipse cx="42" cy="74" rx="4.5" ry="3.5" fill="#fffdff" stroke="#c2b5d1" stroke-width="2" transform="rotate(-15 42 74)"/>
    <ellipse cx="58" cy="74" rx="4.5" ry="3.5" fill="#fffdff" stroke="#c2b5d1" stroke-width="2" transform="rotate(15 58 74)"/>
    <path d="M50 34 C63 34 72 43 72 55 C72 66 63 72 50 72 C37 72 28 66 28 55 C28 43 37 34 50 34Z" fill="#fffdff" stroke="#c2b5d1" stroke-width="2.5"/>
    <path d="M68 50 C71 60 63 70 50 70.5 C43 70.5 38 69 36 67 C48 69 62 65 67 55Z" fill="#eee6f5" opacity=".75"/>
    <path d="M47 35 Q49 30 52 33 Q54 30 55 35" fill="#fffdff" stroke="#c2b5d1" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    ${face(50, 52, 0.82, { mouth: false })}
    <path d="M47.4 56.8 Q50 55.6 52.6 56.8 Q51.5 60 50 60.2 Q48.5 60 47.4 56.8Z" fill="#ff73a5"/>
    <circle cx="49" cy="57.4" r=".7" fill="#fff" opacity=".8"/>
    <path d="M50 60.2 Q47.5 63.8 45 61.6 M50 60.2 Q52.5 63.8 55 61.6" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
  hedgehog: () => `
    <g class="curl">
    <polygon points="${spikes(50, 53, 37, 30, 18)}" fill="#8a5636" stroke="#59331c" stroke-width="2.4" stroke-linejoin="round"/>
    <polygon points="${spikes(50, 54, 31, 25, 15)}" fill="#a36b45" opacity=".82"/>
    <path d="M25 43 L30 46 M32 31 L36 36 M44 25 L46 31 M58 26 L57 32 M69 34 L65 38" stroke="#c9936a" stroke-width="2.2" stroke-linecap="round" opacity=".75"/>
    <g class="tuck">
    <circle cx="31" cy="53" r="5.8" fill="#f5d4aa" stroke="#c49566" stroke-width="2.2"/><circle cx="31" cy="53.5" r="2.8" fill="#ffb8c8"/>
    <circle cx="69" cy="53" r="5.8" fill="#f5d4aa" stroke="#c49566" stroke-width="2.2"/><circle cx="69" cy="53.5" r="2.8" fill="#ffb8c8"/>
    <ellipse cx="37" cy="90.5" rx="7.5" ry="4.5" fill="#e6be92" stroke="#b58658" stroke-width="2.2"/>
    <ellipse cx="63" cy="90.5" rx="7.5" ry="4.5" fill="#e6be92" stroke="#b58658" stroke-width="2.2"/>
    <path d="M50 47 C64 47 72 57 71 70 C70 81 61 88 50 88 C39 88 30 81 29 70 C28 57 36 47 50 47Z" fill="#fae0bc" stroke="#c49566" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M68 65 C69 76 61 86 50 86.5 C42 86.5 36 83 34 79 C45 84 60 82 66 71Z" fill="#e8c394" opacity=".65"/>
    <ellipse cx="40" cy="55" rx="4.5" ry="2.5" fill="#fff" opacity=".45" transform="rotate(-25 40 55)"/>
    <ellipse cx="39" cy="82" rx="4" ry="3" fill="#f0cba0" stroke="#c49566" stroke-width="1.8"/>
    <ellipse cx="61" cy="82" rx="4" ry="3" fill="#f0cba0" stroke="#c49566" stroke-width="1.8"/>
    ${face(50, 62, 0.8, { mouth: false })}
    <ellipse cx="50" cy="69.5" rx="3.8" ry="2.9" fill="${INK}"/>
    <circle cx="48.8" cy="68.5" r="1.1" fill="#fff"/>
    <path d="M47 73.5 Q50 76 53 73.5" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/></g></g>`,
  sheep: () => {
    const cl = [[28, 60, 12.5], [38, 49, 13.5], [50, 46, 14], [62, 49, 13.5], [72, 60, 12.5], [65, 72, 13.5], [50, 74, 14], [35, 72, 13.5], [50, 62, 17]];
    return `
    <rect x="35" y="76" width="7.5" height="17.5" rx="3.5" fill="#5c4b63" stroke="#3e3044" stroke-width="2"/><path d="M35.5 89 H42" stroke="#3e3044" stroke-width="2"/>
    <rect x="57.5" y="76" width="7.5" height="17.5" rx="3.5" fill="#5c4b63" stroke="#3e3044" stroke-width="2"/><path d="M58 89 H64.5" stroke="#3e3044" stroke-width="2"/>
    ${cl.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 2.5}" fill="#cfc6db"/>`).join('')}
    ${cl.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ebe5f3"/>`).join('')}
    ${cl.map(([x, y, r]) => `<circle cx="${x - 1.2}" cy="${y - 1.5}" r="${r - 1.2}" fill="#fffdf9"/>`).join('')}
    <path d="M24 61 Q27 57 30 60 M70 62 Q73 58 76 61 M36 74 Q40 71 43 75 M58 74 Q62 71 65 75" stroke="#dcd4e6" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <g transform="rotate(-24 33 51)"><ellipse cx="33" cy="51" rx="8.5" ry="4.6" fill="#ffe2cf" stroke="#d4a68a" stroke-width="2.2"/><ellipse cx="32.5" cy="51.5" rx="4.8" ry="2.2" fill="#ffb8c6"/></g>
    <g transform="rotate(24 67 51)"><ellipse cx="67" cy="51" rx="8.5" ry="4.6" fill="#ffe2cf" stroke="#d4a68a" stroke-width="2.2"/><ellipse cx="67.5" cy="51.5" rx="4.8" ry="2.2" fill="#ffb8c6"/></g>
    <ellipse cx="50" cy="56" rx="14.5" ry="15.5" fill="#ffe4d1" stroke="#d4a68a" stroke-width="2.4"/>
    <path d="M62 56 C63 64 57 70 50 70.5 C45 70.5 41 69 39 67 C48 69 58 66 62 56Z" fill="#f5ccb3" opacity=".6"/>
    <ellipse cx="50" cy="44" rx="11" ry="3.5" fill="#ebbfa4" opacity=".45"/>
    <circle cx="42" cy="41.5" r="6.6" fill="#cfc6db"/><circle cx="50" cy="39" r="7.4" fill="#cfc6db"/><circle cx="58" cy="41.5" r="6.6" fill="#cfc6db"/>
    <circle cx="42" cy="41.5" r="4.8" fill="#fffdf9"/><circle cx="50" cy="39" r="5.6" fill="#fffdf9"/><circle cx="58" cy="41.5" r="4.8" fill="#fffdf9"/>
    ${face(50, 56, 0.72, { mouth: false })}
    <g class="chew">
      <path d="M52 60 Q65 58 68 64 Q63 67 52 60Z" fill="#91d455" stroke="#438938" stroke-width="1.5"/>
      <path d="M47 59 Q50 63 53 59" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    </g>`;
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

// Farbe mit Zielton mischen (für passende dunklere Umrisse, Schatten und Glanz bei allen Haar-/Gürtelfarben)
function mixHex(hex, target, t) {
  if (!hex || hex[0] !== '#') return target;
  const exp = hex.length === 4 ? `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}` : hex;
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const a = p(exp), b = p(target);
  return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

// Farbtöne für Haare aus der gewählten Grundfarbe ableiten
function hairTones(h) {
  const out = mixHex(h, '#221428', 0.42);
  const sh = mixHex(h, '#26142e', 0.24);
  const hi = mixHex(h, '#ffffff', 0.36);
  return { h, out, sh, hi, ho: `stroke="${out}" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"` };
}

const HO = 'stroke="rgba(0,0,0,.18)" stroke-width="2" stroke-linejoin="round"';
const normLook = (x) => ({ hair: '#7a4a2c', style: 'bun', skin: 0, acc: 'none', casual: 'heart', tutu: 'pink', eyes: 'dark', cheek: 'none', shoes: 'white', ...(typeof x === 'string' ? { hair: x } : (x || {})) });

// Haare hinter dem Kopf / Körper
function hairBack(L) {
  const { h, out, sh, hi, ho } = hairTones(L.hair);
  switch (L.style) {
    case 'bun':
      return `<ellipse cx="50" cy="11.5" rx="11" ry="9.5" fill="${h}" ${ho}/>
        <path d="M40 14 Q50 18.5 60 14 Q58 20 50 20.5 Q42 20 40 14Z" fill="${sh}" opacity=".55"/>
        <path d="M43 9 Q49 5.5 55.5 8" stroke="${hi}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".65"/>
        <path d="M43 13 Q50 10.5 57 13" stroke="${out}" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".35"/>
        <path d="M41 18.5 Q50 15.5 59 18.5" stroke="#ff6fa8" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M41.5 18.5 Q50 15.8 58.5 18.5" stroke="#d12f78" stroke-width="1.1" fill="none" stroke-linecap="round" opacity=".55"/>`;
    case 'buns2':
      return [-1, 1].map((s) => {
        const cx = 50 + s * 20.5, cy = 16.5;
        return `<circle cx="${cx}" cy="${cy}" r="9.4" fill="${h}" ${ho}/>
          <path d="M${cx - 7.5} ${cy + 2.5} Q${cx} ${cy + 8.5} ${cx + 7.5} ${cy + 2.5} Q${cx + 5} ${cy + 9} ${cx} ${cy + 9.2} Q${cx - 5} ${cy + 9} ${cx - 7.5} ${cy + 2.5}Z" fill="${sh}" opacity=".5"/>
          <path d="M${cx - 4.5} ${cy - 4.5} Q${cx - 1} ${cy - 7} ${cx + 3} ${cy - 4.8}" stroke="${hi}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".65"/>
          <path d="M${cx - s * 5.5} ${cy + 5.8} Q${cx - s * 2} ${cy + 3.8} ${cx + s * 1.5} ${cy + 7.5}" stroke="#ff6fa8" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
      }).join('');
    case 'pigtails':
      return `<path d="M29 36 C15 37 9 50 13 65 C15 71 21 75 24 72 C22 68 25 65 29 58Z" fill="${h}" ${ho}/>
        <path d="M28 42 C20 46 18 58 22 68 C25 66 28 60 29 52Z" fill="${sh}" opacity=".55"/>
        <path d="M18 45 Q14 54 16 64" stroke="${hi}" stroke-width="2.1" fill="none" stroke-linecap="round" opacity=".55"/>
        <path d="M71 36 C85 37 91 50 87 65 C85 71 79 75 76 72 C78 68 75 65 71 58Z" fill="${h}" ${ho}/>
        <path d="M72 42 C80 46 82 58 78 68 C75 66 72 60 71 52Z" fill="${sh}" opacity=".55"/>
        <path d="M82 45 Q86 54 84 64" stroke="${hi}" stroke-width="2.1" fill="none" stroke-linecap="round" opacity=".45"/>`;
    case 'ponytail':
      return `<path d="M67 20 C84 16 94 31 90 54 C88 66 82 74 75 75 C81 66 80 56 76 47 C74 42 71 38 69 34Z" fill="${h}" ${ho}/>
        <path d="M70 30 C77 38 80 54 75 73 C81 69 84 56 81 42 C79 34 74 28 70 30Z" fill="${sh}" opacity=".5"/>
        <path d="M74 24 Q85 30 85 48" stroke="${hi}" stroke-width="2.3" fill="none" stroke-linecap="round" opacity=".58"/>
        <path d="M78 52 Q81 61 79 68" stroke="${out}" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".32"/>`;
    case 'short':
      return `<path d="M25 39 C23 50 25 57 31 60 L69 60 C75 57 77 50 75 39Z" fill="${sh}" ${ho}/>`;
    case 'bob':
      return `<path d="M25 38 C21 53 23 64 31 67 L69 67 C77 64 79 53 75 38Z" fill="${sh}" ${ho}/>`;
    case 'long':
      return `<path d="M26 35 C20 55 19 77 24 94 C31 92 35 95 42 94 L58 94 C65 95 69 92 76 94 C81 77 80 55 74 35Z" fill="${h}" ${ho}/>
        <path d="M30 48 L30 92 L70 92 L70 48Z" fill="${sh}" opacity=".5"/>
        <path d="M25 56 Q23 73 26 88 M75 56 Q77 73 74 88" stroke="${hi}" stroke-width="2.1" fill="none" stroke-linecap="round" opacity=".45"/>
        <path d="M30 62 L29 89 M70 62 L71 89" stroke="${out}" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".28"/>`;
    case 'wavy':
      return `<path d="M26 35 C18 48 25 57 20 69 C16 79 22 88 26 95 C34 90 40 97 47 93 C50 96 53 96 56 93 C62 97 68 90 74 95 C79 88 84 79 80 69 C75 57 82 48 74 35Z" fill="${h}" ${ho}/>
        <path d="M31 48 Q28 70 32 92 L68 92 Q72 70 69 48Z" fill="${sh}" opacity=".48"/>
        <path d="M25 50 Q21 58 24 67 Q20 76 25 85" stroke="${hi}" stroke-width="2.1" fill="none" stroke-linecap="round" opacity=".5"/>
        <path d="M75 50 Q79 58 76 67 Q80 76 75 85" stroke="${hi}" stroke-width="1.9" fill="none" stroke-linecap="round" opacity=".38"/>`;
    case 'curly':
      return `<path d="M29 19 C22 21 20 29 24 34 C17 38 17 48 23 53 C18 59 21 69 29 72 C32 76 39 76 43 72 L57 72 C61 76 68 76 71 72 C79 69 82 59 77 53 C83 48 83 38 76 34 C80 29 78 21 71 19 C67 11 58 10 50 13 C42 10 33 11 29 19Z" fill="${h}" ${ho}/>
        <path d="M32 48 L32 71 L68 71 L68 48Z" fill="${sh}" opacity=".55"/>
        ${[[24, 43], [24, 60], [76, 43], [76, 60], [34, 17], [66, 17]].map(([x, y]) =>
          `<path d="M${x - 3} ${y - 2} Q${x} ${y - 5} ${x + 3} ${y - 1.5}" stroke="${hi}" stroke-width="1.9" fill="none" stroke-linecap="round" opacity=".55"/>`
        ).join('')}`;
    case 'afro':
      return `<path d="M24 22 C17 25 14 35 17 44 C15 53 20 62 29 65 C35 68 43 68 50 67 C57 68 65 68 71 65 C80 62 85 53 83 44 C86 35 83 25 76 22 C75 13 67 7 59 8 C55 2 45 2 41 8 C33 7 25 13 24 22Z" fill="${h}" ${ho}/>
        <path d="M58 12 C73 16 83 30 81 46 C79 58 69 65 56 66 C66 61 74 51 74 37 C74 24 67 16 58 12Z" fill="${sh}" opacity=".45"/>
        <path d="M28 19 Q34 12 43 12 M21 34 Q21 26 26 22 M46 8 Q51 6 56 9" stroke="${hi}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".48"/>`;
    case 'sidepony':
      return `<path d="M29 29 C14 29 8 44 10 62 C12 73 18 82 25 83 C18 73 20 61 25 51 C27 46 29 41 30 37Z" fill="${h}" ${ho}/>
        <path d="M27 38 C20 46 17 61 22 78 C17 72 16 58 20 46 C22 40 25 37 27 38Z" fill="${sh}" opacity=".5"/>
        <path d="M23 34 Q13 42 14 58" stroke="${hi}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".58"/>`;
    case 'twobraids':
    case 'braid':
      return `<path d="M27 38 C24 51 26 60 33 63 L67 63 C74 60 76 51 73 38Z" fill="${sh}" opacity=".7"/>`;
    default:
      return '';
  }
}

// Flechtzopf-Hilfe (saubere überlappende Zopfglieder mit Haargummi und Quaste)
function braidStrand(x, y0, n, side, tones, tieColor = '#ff5a9a') {
  const { h, sh, hi, ho } = tones;
  let s = '';
  for (let i = 0; i < n; i++) {
    const cx = x + side * (i === 0 ? 0 : i === 1 ? 2.4 : i === 2 ? 3 : 2.2);
    const cy = y0 + i * 8;
    s += `<ellipse cx="${cx - side * 1.2}" cy="${cy}" rx="4.2" ry="4.9" fill="${h}" ${ho} transform="rotate(${side * 16} ${cx - side * 1.2} ${cy})"/>`
      + `<ellipse cx="${cx + side * 1.4}" cy="${cy + 2}" rx="4" ry="4.7" fill="${i % 2 ? sh : h}" ${ho} transform="rotate(${-side * 16} ${cx + side * 1.4} ${cy + 2})"/>`;
  }
  const ex = x + side * 2.1, ey = y0 + n * 8 + 1.5;
  s += `<path d="M${ex - 3.5} ${ey + 2} Q${ex - 5} ${ey + 9.5} ${ex} ${ey + 12.5} Q${ex + 5} ${ey + 9.5} ${ex + 3.5} ${ey + 2}Z" fill="${h}" ${ho}/>`
    + `<path d="M${ex - 1.4} ${ey + 4} Q${ex - 1.8} ${ey + 8} ${ex - 0.5} ${ey + 10}" stroke="${hi}" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".5"/>`
    + `<rect x="${ex - 4}" y="${ey - 1.6}" width="8" height="4.2" rx="2.1" fill="${tieColor}" stroke="#c92a6d" stroke-width="1.4"/>`;
  return s;
}

// Haare vor dem Gesicht (Pony, Scheitel, Glanz & seitliche Strähnen)
function hairFront(L, skinO) {
  const tones = hairTones(L.hair);
  const { h, out, hi, ho } = tones;
  // Zarter Schatten unter dem Pony auf der Stirn
  let s = `<path d="M29 39 Q38 31 46 33 Q52 28 58 33 Q66 32 71 39 Q65 29 50 28 Q35 29 29 39Z" fill="${skinO}" opacity=".26"/>`;

  // Seitliche Rahmensträhnen vor der Hauptkappe, damit kein harter Übergang entsteht
  if (L.style === 'bob') {
    s += `<path d="M26.5 34 C21 48 22.5 61 31 66.5 C34.5 60 33 48 30.5 38Z" fill="${h}" ${ho}/>`
      + `<path d="M73.5 34 C79 48 77.5 61 69 66.5 C65.5 60 67 48 69.5 38Z" fill="${h}" ${ho}/>`
      + `<path d="M25.5 47 Q25 55 28.5 61" stroke="${hi}" stroke-width="1.9" fill="none" stroke-linecap="round" opacity=".55"/>`;
  }
  if (L.style === 'long' || L.style === 'wavy') {
    s += `<path d="M26.5 35 C23.8 47 25.2 58 29.5 65 C32 58 31.4 47 29.5 38Z" fill="${h}" ${ho}/>`
      + `<path d="M73.5 35 C76.2 47 74.8 58 70.5 65 C68 58 68.6 47 70.5 38Z" fill="${h}" ${ho}/>`;
  }

  // Haupt-Haarkappe & Pony (für Kurzhaar frech gestuft, für Locken lockiger)
  if (L.style === 'short') {
    s += `<path d="M26 42 C24.5 22 34.5 14 50 14 C65.5 14 75.5 22 74 42 C71.5 36 69 32 65 32.5 C61 28 56 26.5 52 31.5 C47.5 26 41 26.5 37 32.5 C32.5 31 28.5 35 26 42Z" fill="${h}" ${ho}/>`
      + `<path d="M35 17 Q38 11 43 14.5 M57 15.5 Q62 12 65 16.5" stroke="${out}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".5"/>`;
  } else if (L.style === 'curly' || L.style === 'afro') {
    s += `<path d="M26.5 41 C25 22 35 14 50 14 C65 14 75 22 73.5 41 C70 33 65 30 60 32 C56 27 49 27 45 31 C40 27 34 29 31 34 C29 34 27.5 37 26.5 41Z" fill="${h}" ${ho}/>`;
    if (L.style === 'curly') {
      s += [[32, 23, 5.5], [42, 18.5, 6], [53, 18, 6], [64, 21.5, 5.5]].map(([x, y, r]) =>
        `<circle cx="${x}" cy="${y}" r="${r}" fill="${h}" stroke="${out}" stroke-width="1.6"/>`
      ).join('');
    }
  } else {
    s += `<path d="M26.5 43 C24.5 21 35 14 50 14 C65 14 75.5 21 73.5 43 C70.5 34 65 30 58 31 C54.5 26 51.5 24 47 30.5 C40 29 32 32 26.5 43Z" fill="${h}" ${ho}/>`
      + `<path d="M47 29.5 Q49 24 52 20" stroke="${out}" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".35"/>`;
  }

  // Glanzlicht von oben links (zwei weiche Lichtbögen + feiner weißer Schimmer)
  s += `<path d="M34 24 Q42 18 52 18.5" stroke="${hi}" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".72"/>`
    + `<path d="M35.5 23.2 Q42 18.8 49.5 19" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".42"/>`
    + `<path d="M56.5 19.2 Q60.5 20.2 63.5 22.5" stroke="${hi}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".55"/>`;

  // Haargummis & Flechtzöpfe
  if (L.style === 'pigtails') {
    s += `<circle cx="26.5" cy="38.5" r="3.8" fill="#ff6fa8" stroke="#d12f78" stroke-width="1.5"/><circle cx="25.5" cy="37.4" r="1.1" fill="#fff" opacity=".65"/>`
      + `<circle cx="73.5" cy="38.5" r="3.8" fill="#ff6fa8" stroke="#d12f78" stroke-width="1.5"/><circle cx="72.5" cy="37.4" r="1.1" fill="#fff" opacity=".65"/>`;
  }
  if (L.style === 'ponytail') {
    s += `<ellipse cx="69.5" cy="23.5" rx="4.4" ry="3.4" fill="#ff6fa8" stroke="#d12f78" stroke-width="1.5" transform="rotate(32 69.5 23.5)"/><circle cx="68.5" cy="22.3" r="1.1" fill="#fff" opacity=".65"/>`;
  }
  if (L.style === 'sidepony') {
    s += `<ellipse cx="26.5" cy="30.5" rx="4.4" ry="3.4" fill="#ffd23b" stroke="#d99600" stroke-width="1.5" transform="rotate(-30 26.5 30.5)"/><circle cx="25.5" cy="29.4" r="1.1" fill="#fff" opacity=".7"/>`;
  }
  if (L.style === 'twobraids') {
    s += braidStrand(26.5, 45, 4, -1, tones) + braidStrand(73.5, 45, 4, 1, tones);
  }
  if (L.style === 'braid') {
    s += braidStrand(73.5, 45, 5, 1, tones);
  }
  return s;
}

// Gesicht: Sommersprossen, Glitzer, Aufkleber
function cheek(L) {
  switch (L.cheek) {
    case 'freckles':
      return [[35.5, 47.2, 0.85], [38.2, 48.8, 0.95], [34.2, 49.8, 0.75], [40.8, 47.6, 0.7],
        [64.5, 47.2, 0.85], [61.8, 48.8, 0.95], [65.8, 49.8, 0.75], [59.2, 47.6, 0.7]]
        .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#a8643c" opacity=".82"/>`).join('');
    case 'heart':
      return `<path d="M37.5 52.2 C35.5 50.4 34.4 49.1 35.3 48 C36.2 47.1 37.2 47.6 37.5 48.6 C37.8 47.6 38.8 47.1 39.7 48 C40.6 49.1 39.5 50.4 37.5 52.2Z" fill="#ff5286" stroke="#c92a5e" stroke-width=".7" stroke-linejoin="round"/>
        <circle cx="36.4" cy="48.8" r=".6" fill="#fff" opacity=".75"/>`;
    case 'star':
      return `<path d="M62.5 45.8 L63.5 48.3 L66.2 48.5 L64.1 50.2 L64.8 52.8 L62.5 51.3 L60.2 52.8 L60.9 50.2 L58.8 48.5 L61.5 48.3Z" fill="#ffd23b" stroke="#d99600" stroke-width=".7" stroke-linejoin="round"/>
        <circle cx="62" cy="48.8" r=".7" fill="#fff" opacity=".8"/>`;
    case 'glitter':
      return [[35.5, 46.5, 2, '#c9a7ff'], [64.5, 46.5, 2, '#c9a7ff'], [39, 50.5, 1.4, '#ffd23b'], [61, 50.5, 1.4, '#ff8cc6']]
        .map(([x, y, r, c]) => `<path d="M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3}Z" fill="${c}" stroke="#fff" stroke-width=".4"/>`).join('');
    case 'rosy':
      return `<ellipse cx="37.5" cy="49" rx="4.8" ry="2.7" fill="#ff5a9a" opacity=".42"/><ellipse cx="62.5" cy="49" rx="4.8" ry="2.7" fill="#ff5a9a" opacity=".42"/>
        <circle cx="36.2" cy="48.4" r=".7" fill="#fff" opacity=".6"/><circle cx="61.2" cy="48.4" r=".7" fill="#fff" opacity=".6"/>`;
    default: return '';
  }
}

// Extras: Krone, Brille, Katzenohren, Hüte, Schleife ...
function accessory(L) {
  const { h, out, hi } = hairTones(L.hair);
  switch (L.acc) {
    case 'captain':
      return `<path d="M24 28 C23 13 35 10 50 10 C65 10 77 13 76 28Z" fill="#fff" stroke="#bfb6cc" stroke-width="2" stroke-linejoin="round"/>
        <path d="M30 14 Q42 11 55 12" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M26 25 Q50 22 74 25 L73 31 Q50 28 27 31Z" fill="#2f4a8a" stroke="#1e3264" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M28 29 Q50 38 72 29 Q50 33 28 29Z" fill="#213566" stroke="#16254a" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M33 31.5 Q45 34.5 55 33" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".35"/>
        <path d="M27 25.5 Q50 22.8 73 25.5" stroke="#ffd23b" stroke-width="1.8" fill="none"/>
        <circle cx="50" cy="19" r="4.8" fill="#ffd23b" stroke="#d99600" stroke-width="1.4"/>
        <path d="M50 16.2 V21.8 M48.2 17.8 H51.8 M47.5 19.6 Q50 22.8 52.5 19.6" stroke="#2f4a8a" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
    case 'sunglasses':
      return `<path d="M32 42 L28 39 M68 42 L72 39" stroke="#3a2a35" stroke-width="2" stroke-linecap="round"/>
        <path d="M47.5 42.2 Q50 40.8 52.5 42.2" stroke="#ff6fa8" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <rect x="33.5" y="38.5" width="14.5" height="9.8" rx="4.4" fill="#3a2a35" stroke="#ff6fa8" stroke-width="1.8"/>
        <rect x="52" y="38.5" width="14.5" height="9.8" rx="4.4" fill="#3a2a35" stroke="#ff6fa8" stroke-width="1.8"/>
        <path d="M36.5 41 L39.5 45.5 M39.5 40.8 L41.5 43.8" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity=".55"/>
        <path d="M55 41 L58 45.5 M58 40.8 L60 43.8" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity=".55"/>`;
    case 'headphones':
      return `<path d="M24.5 41 C24.5 11 38 9.5 50 9.5 C62 9.5 75.5 11 75.5 41" stroke="#7356e0" stroke-width="5.6" fill="none" stroke-linecap="round"/>
        <path d="M24.5 41 C24.5 11 38 9.5 50 9.5 C62 9.5 75.5 11 75.5 41" stroke="#a98bff" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M38 11.2 Q50 9.8 62 11.2" stroke="#ffd9ea" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <rect x="19.5" y="34.5" width="9.5" height="16.5" rx="4.6" fill="#ff7eb6" stroke="#d12f78" stroke-width="1.9"/>
        <rect x="26.5" y="36.5" width="3.5" height="12.5" rx="1.8" fill="#ffe2ef"/>
        <path d="M22.5 38.5 V45.5" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>
        <rect x="71" y="34.5" width="9.5" height="16.5" rx="4.6" fill="#ff7eb6" stroke="#d12f78" stroke-width="1.9"/>
        <rect x="70" y="36.5" width="3.5" height="12.5" rx="1.8" fill="#ffe2ef"/>
        <path d="M77.5 38.5 V45.5" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".45"/>`;
    case 'flowercrown':
      return `<path d="M26 28 Q50 10 74 28" stroke="#3fa34a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        ${[[32, 22, -30], [42, 16.5, -15], [58, 16.5, 15], [68, 22, 30]].map(([x, y, a]) =>
          `<ellipse cx="${x}" cy="${y}" rx="4.2" ry="2.2" fill="#62cc5c" stroke="#2f8f3a" stroke-width="1.1" transform="rotate(${a} ${x} ${y})"/>`
        ).join('')}
        ${[[28.5, 25.5, '#ff7eb6', '#d12f78'], [37, 19, '#ffd23b', '#d99600'], [45.5, 15.5, '#a98bff', '#7356e0'], [54.5, 15.5, '#ff7eb6', '#d12f78'], [63, 19, '#ffd23b', '#d99600'], [71.5, 25.5, '#5aa9ff', '#2f7fd6']].map(([x, y, c, o]) =>
          `<g transform="translate(${x} ${y})">
            ${[0, 72, 144, 216, 288].map((a) => `<circle cx="0" cy="-2.4" r="2.1" fill="${c}" stroke="${o}" stroke-width=".7" transform="rotate(${a})"/>`).join('')}
            <circle cx="0" cy="0" r="1.7" fill="#fff4a8" stroke="${o}" stroke-width=".5"/>
          </g>`
        ).join('')}`;
    case 'bunnyears':
      return `<path d="M31 20 Q50 10 69 20" stroke="#e2559a" stroke-width="4.4" fill="none" stroke-linecap="round"/>
        <path d="M31 20 Q50 10 69 20" stroke="#ff8cc6" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <g transform="rotate(-13 40 12)">
          <ellipse cx="40" cy="5.5" rx="5.6" ry="12" fill="#fff" stroke="#bfb6cc" stroke-width="2"/>
          <ellipse cx="40" cy="6.8" rx="2.8" ry="7.8" fill="#ffb8d4"/>
          <path d="M37 2 Q37.5 -2 39.5 -3" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round"/>
        </g>
        <g transform="rotate(16 60 12)">
          <ellipse cx="60" cy="5.5" rx="5.6" ry="12" fill="#fff" stroke="#bfb6cc" stroke-width="2"/>
          <ellipse cx="60" cy="6.8" rx="2.8" ry="7.8" fill="#ffb8d4"/>
        </g>`;
    case 'unicorn':
      return `<path d="M36 22 L33 11 L43 17Z" fill="#fff" stroke="#d8cce6" stroke-width="1.7" stroke-linejoin="round"/><path d="M36.5 19.5 L35.2 14 L40.5 17.5Z" fill="#ffb8d4"/>
        <path d="M64 22 L67 11 L57 17Z" fill="#fff" stroke="#d8cce6" stroke-width="1.7" stroke-linejoin="round"/><path d="M63.5 19.5 L64.8 14 L59.5 17.5Z" fill="#ffb8d4"/>
        <path d="M45.5 18 L50 -5.5 L54.5 18 Q50 19.5 45.5 18Z" fill="#ffe27a" stroke="#d99600" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M46.5 14 L53.5 11.2 M47.5 8.5 L52.5 6.2 M48.6 3 L51.4 1.5" stroke="#e6a100" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M48 14 L49.6 1" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".65"/>
        <circle cx="43.5" cy="18.5" r="3.4" fill="#ff8cc6" stroke="#d12f78" stroke-width="1.1"/><circle cx="43.5" cy="18.5" r="1.2" fill="#fff4a8"/>
        <circle cx="56.5" cy="18.5" r="3.4" fill="#a98bff" stroke="#7356e0" stroke-width="1.1"/><circle cx="56.5" cy="18.5" r="1.2" fill="#fff4a8"/>
        <circle cx="50" cy="19.5" r="3.2" fill="#5fd3c0" stroke="#2a9f8c" stroke-width="1.1"/><circle cx="50" cy="19.5" r="1.1" fill="#fff4a8"/>`;
    case 'cap':
      return `<path d="M25.5 30 C25.5 14 36 12 50 12 C64 12 74.5 14 74.5 30Z" fill="#4fb3ff" stroke="#2275c9" stroke-width="2.1" stroke-linejoin="round"/>
        <path d="M50 12 Q45 20 45 29 M50 12 Q57 20 58 29" stroke="#2275c9" stroke-width="1.2" fill="none" opacity=".35"/>
        <path d="M33 17 Q41 13.5 49 14" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".45"/>
        <circle cx="50" cy="12.5" r="2.6" fill="#ffd23b" stroke="#d99600" stroke-width="1.2"/>
        <path d="M56 27.5 Q75 26 86 32 Q74 35.5 55 32Z" fill="#2a86d6" stroke="#1b5ea3" stroke-width="1.9" stroke-linejoin="round"/>
        <path d="M62 29.5 Q74 29 81 31.8" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".35"/>
        <path d="M40 21.5 L41.2 24 L44 24.3 L41.8 26 L42.4 28.6 L40 27.2 L37.6 28.6 L38.2 26 L36 24.3 L38.8 24Z" fill="#ffd23b"/>`;
    case 'witchhat':
      return `<path d="M20 26.5 Q50 18 80 26.5 Q50 34 20 26.5Z" fill="#7356e0" stroke="#4d34a8" stroke-width="2" stroke-linejoin="round"/>
        <path d="M34 25 C37 14 43 4 53 -6 C54 1 60 6 66 25 Q50 28.5 34 25Z" fill="#9b7bff" stroke="#4d34a8" stroke-width="2" stroke-linejoin="round"/>
        <path d="M52 -3 C55 6 58 14 64 24 L56 26 C55 15 54 6 52 -3Z" fill="#7356e0" opacity=".45"/>
        <path d="M37 22.5 Q50 25.5 63 22.5" stroke="#ffd23b" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <rect x="46.5" y="21.5" width="7" height="5" rx="1.4" fill="#ff9a2e" stroke="#b86200" stroke-width="1.2"/>
        <path d="M48 9 L49.1 11.6 L52 11.8 L49.8 13.5 L50.5 16.2 L48 14.6 L45.5 16.2 L46.2 13.5 L44 11.8 L46.9 11.6Z" fill="#ffd23b"/>
        <circle cx="57" cy="14" r="1.4" fill="#fff4a8"/>`;
    case 'bow':
      return `<path d="M64 23 L60 32 L64.5 29.5 L67 33 L68 23Z M70 23 L73 33 L75.5 29.5 L79 32 L73 23Z" fill="#ff5a9a" stroke="#c92a6d" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M67 21 C59 12 52 15 55 24 C57 29 63 27 67 22Z" fill="#ff7eb6" stroke="#c92a6d" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M67 21 C75 12 82 15 79 24 C77 29 71 27 67 22Z" fill="#ff7eb6" stroke="#c92a6d" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M58 20 Q61 21.5 64 21.5 M76 20 Q73 21.5 70 21.5" stroke="#c92a6d" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".5"/>
        <ellipse cx="67" cy="21.5" rx="3.8" ry="3.4" fill="#ff9ccb" stroke="#c92a6d" stroke-width="1.6"/>
        <circle cx="65.8" cy="20.4" r="1.1" fill="#fff" opacity=".7"/>`;
    case 'flower':
      return `<ellipse cx="25" cy="28" rx="4.5" ry="2.2" fill="#62cc5c" stroke="#2f8f3a" stroke-width="1.2" transform="rotate(-35 25 28)"/>
        <ellipse cx="36" cy="20" rx="4.5" ry="2.2" fill="#62cc5c" stroke="#2f8f3a" stroke-width="1.2" transform="rotate(-15 36 20)"/>
        <g transform="translate(31 24.5)">
          ${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-4.4" rx="3.2" ry="4.1" fill="#fff" stroke="#e28ab5" stroke-width="1.3" transform="rotate(${a})"/>`).join('')}
          <circle cx="0" cy="0" r="3.4" fill="#ffd23b" stroke="#d99600" stroke-width="1.2"/>
          <circle cx="-1" cy="-1" r="1" fill="#fff" opacity=".75"/>
        </g>`;
    case 'headband':
      return `<path d="M26.5 34 Q50 10 73.5 34" stroke="#d12f78" stroke-width="6.2" fill="none" stroke-linecap="round"/>
        <path d="M26.5 34 Q50 10 73.5 34" stroke="#ff7eb6" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M35 24 Q45 16.5 55 18" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".5"/>
        <path d="M62 17.5 L63.5 21 L67.2 21.3 L64.4 23.6 L65.3 27.2 L62 25.2 L58.7 27.2 L59.6 23.6 L56.8 21.3 L60.5 21Z" fill="#ffd23b" stroke="#d99600" stroke-width="1.2" stroke-linejoin="round"/>`;
    case 'star':
      return `<path d="M32.5 17.5 L35.2 23.6 L41.8 24.2 L36.8 28.5 L38.4 35 L32.5 31.5 L26.6 35 L28.2 28.5 L23.2 24.2 L29.8 23.6Z" fill="#ffd23b" stroke="#d99600" stroke-width="1.7" stroke-linejoin="round"/>
        <path d="M32.5 20.5 L34.1 24.6 L38.2 25 L35.1 27.6 L36 31.4 L32.5 29.3 L29 31.4 L29.9 27.6 L26.8 25 L30.9 24.6Z" fill="#fff2a6" opacity=".65"/>
        <circle cx="42.5" cy="21" r="1.4" fill="#fff4a8"/><circle cx="24" cy="31.5" r="1.1" fill="#fff4a8"/>`;
    case 'glasses':
      return `<path d="M36.5 43.2 L28.5 40 M63.5 43.2 L71.5 40" stroke="#7356e0" stroke-width="2" stroke-linecap="round"/>
        <path d="M49.4 43.4 Q50 42 50.6 43.4" stroke="#7356e0" stroke-width="2.1" fill="none" stroke-linecap="round"/>
        <circle cx="43" cy="44" r="6.5" fill="rgba(255,255,255,.26)" stroke="#7356e0" stroke-width="2.2"/>
        <circle cx="57" cy="44" r="6.5" fill="rgba(255,255,255,.26)" stroke="#7356e0" stroke-width="2.2"/>
        <path d="M39.5 40.8 L41.5 42.8 M53.5 40.8 L55.5 42.8" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>`;
    case 'catears':
      return `<path d="M29 26 C26 17 26.5 9 30 6.5 C34 7.5 41 12.5 45 18Z" fill="${h}" stroke="${out}" stroke-width="2.1" stroke-linejoin="round"/>
        <path d="M31.5 21.5 C30 16 30.5 12 32 10.5 C34.8 11.5 38.5 14.5 41 18Z" fill="#ffb8d4"/>
        <path d="M30 13 Q32 9.5 36 11" stroke="${hi}" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".5"/>
        <path d="M71 26 C74 17 73.5 9 70 6.5 C66 7.5 59 12.5 55 18Z" fill="${h}" stroke="${out}" stroke-width="2.1" stroke-linejoin="round"/>
        <path d="M68.5 21.5 C70 16 69.5 12 68 10.5 C65.2 11.5 61.5 14.5 59 18Z" fill="#ffb8d4"/>`;
    case 'crown':
      return `<path d="M34 20 L35.5 6 L43.5 13 L50 3 L56.5 13 L64.5 6 L66 20 Q50 22.5 34 20Z" fill="#ffd23b" stroke="#d99600" stroke-width="1.9" stroke-linejoin="round"/>
        <path d="M35 17.5 Q50 20 65 17.5 L65.8 20 Q50 22.5 34.2 20Z" fill="#f0b018"/>
        <path d="M37.5 9 L38.5 16.5 M50 5.5 L50 15" stroke="#fff7c2" stroke-width="1.4" stroke-linecap="round" opacity=".65"/>
        <circle cx="35.5" cy="5.5" r="2.1" fill="#ffe680" stroke="#d99600" stroke-width="1.1"/>
        <circle cx="50" cy="2.5" r="2.4" fill="#ffe680" stroke="#d99600" stroke-width="1.1"/>
        <circle cx="64.5" cy="5.5" r="2.1" fill="#ffe680" stroke="#d99600" stroke-width="1.1"/>
        <circle cx="50" cy="14.5" r="2.6" fill="#ff5286" stroke="#c92a5e" stroke-width=".9"/><circle cx="49.2" cy="13.7" r=".8" fill="#fff" opacity=".8"/>
        <circle cx="40.5" cy="15.8" r="1.9" fill="#4fb3ff" stroke="#2275c9" stroke-width=".8"/>
        <circle cx="59.5" cy="15.8" r="1.9" fill="#62cc5c" stroke="#2f8f3a" stroke-width=".8"/>`;
    default: return '';
  }
}

function headFront(L) {
  const [skin, skinO] = SKINS[L.skin] || SKINS[0];
  const browC = mixHex(L.hair, '#221428', 0.45);
  return `
    <circle cx="27.5" cy="43.5" r="4.6" fill="${skin}" stroke="${skinO}" stroke-width="2"/>
    <path d="M26.5 42.2 Q28.2 43.5 26.8 45.2" stroke="${skinO}" stroke-width="1.3" fill="none" stroke-linecap="round"/>
    <circle cx="72.5" cy="43.5" r="4.6" fill="${skin}" stroke="${skinO}" stroke-width="2"/>
    <path d="M73.5 42.2 Q71.8 43.5 73.2 45.2" stroke="${skinO}" stroke-width="1.3" fill="none" stroke-linecap="round"/>
    <path d="M27.5 39 C27.5 23 36.5 17 50 17 C63.5 17 72.5 23 72.5 39 C72.5 53.5 63.5 62.5 50 62.5 C36.5 62.5 27.5 53.5 27.5 39Z" fill="${skin}" stroke="${skinO}" stroke-width="2.3" stroke-linejoin="round"/>
    <path d="M68 35 C71.5 47 64 59.5 50 61.5 C59 58 67 49 68 35Z" fill="${skinO}" opacity=".32"/>
    <ellipse cx="37.5" cy="36" rx="4.5" ry="2.2" fill="#fff" opacity=".24" transform="rotate(-18 37.5 36)"/>
    ${hairFront(L, skinO)}
    <path d="M40.3 38.2 Q43.3 36.7 46 37.9 M54 37.9 Q56.7 36.7 59.7 38.2" stroke="${browC}" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".62"/>
    ${face(50, 44, 0.95, { eye: EYES[L.eyes] || EYES.dark })}
    ${cheek(L)}
    ${accessory(L)}`;
}

export function avatarHead(look) {
  const L = normLook(look);
  return svg(hairBack(L) + headFront(L), { vb: '10 -8 80 80' });
}

const EMBLEMS = {
  dino: `<path d="M40 92 C40 84 44 80 48.5 79.5 C50 74.5 55.5 73.5 59 76 C61.5 77.8 61 81.5 57.5 82.5 L55.5 82.5 C59.5 85.5 59 90.5 57.5 93 L54.2 93 L53.5 89 L48 89 L47.2 93 L43.5 93 Q40 93 40 92Z" fill="#fff" stroke="#2f8f3a" stroke-width="1.1" stroke-linejoin="round"/>
    <path d="M48 79 L46 77 M45 81 L42.5 80" stroke="#ffd23b" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="56.5" cy="78.2" r="1.1" fill="#2f8f3a"/>`,
  horn: `<path d="M46.5 92 L50 73.5 L53.5 92Z" fill="#ffe27a" stroke="#d99600" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M47.6 87 L52.4 85 M48.3 82 L51.7 80.5" stroke="#e6a100" stroke-width="1.1"/>
    <circle cx="42.5" cy="80.5" r="2" fill="#ff8cc6"/><circle cx="57.5" cy="80.5" r="2" fill="#9b7bff"/><circle cx="50" cy="70.5" r="1.4" fill="#ffd23b"/>`,
  moon: `<path d="M54 75.5 A8.2 8.2 0 1 0 54 91.5 A6.2 6.2 0 1 1 54 75.5Z" fill="#fff4a8" stroke="#e6b400" stroke-width="1" stroke-linejoin="round"/>
    <circle cx="56" cy="81" r="1.2" fill="#fff"/>`,
  shell: `<path d="M41.5 89 C41.5 78 45.5 75 50 75 C54.5 75 58.5 78 58.5 89 Q50 92.5 41.5 89Z" fill="#ffc2dc" stroke="#d12f78" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="M50 75.5 V90.5 M45.5 77.5 L47.5 90 M54.5 77.5 L52.5 90" stroke="#e2559a" stroke-width="1" stroke-linecap="round"/>`,
  snow: `<path d="M50 75 V92 M42.5 79.3 L57.5 87.7 M57.5 79.3 L42.5 87.7" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="50" cy="83.5" r="2.2" fill="#bfe8ff" stroke="#fff" stroke-width="1.1"/>`,
  heart: `<path d="M50 92.5 C43.5 86.8 39.5 82.4 42.5 78.2 C44.8 75.2 48.8 76.4 50 79.6 C51.2 76.4 55.2 75.2 57.5 78.2 C60.5 82.4 56.5 86.8 50 92.5Z" fill="#fff" stroke="#e2559a" stroke-width="1.2" stroke-linejoin="round"/>
    <ellipse cx="45.5" cy="80.2" rx="1.6" ry="1" fill="#ffd9ea" transform="rotate(-25 45.5 80.2)"/>`,
  star: `<path d="M50 74.5 L52.7 81 L59.8 81.6 L54.4 86.2 L56.1 93 L50 89.2 L43.9 93 L45.6 86.2 L40.2 81.6 L47.3 81Z" fill="#fff6c2" stroke="#e6a100" stroke-width="1.2" stroke-linejoin="round"/>
    <circle cx="48.5" cy="82.5" r="1.4" fill="#fff"/>`,
  flower: `<g transform="translate(50 83.5)">
    ${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-4.8" rx="3.3" ry="4.4" fill="#fff" stroke="#f0a8c8" stroke-width="1" transform="rotate(${a})"/>`).join('')}
    <circle cx="0" cy="0" r="3.4" fill="#ff7eb6" stroke="#d12f78" stroke-width="1"/>
    <circle cx="-1" cy="-1" r="1" fill="#fff" opacity=".7"/>
  </g>`,
  bolt: `<path d="M53.5 74 L43.5 86 L49.5 86 L46.5 95 L57 82 L51 82Z" fill="#fff4a8" stroke="#d99600" stroke-width="1.2" stroke-linejoin="round"/>`,
  gem: `<path d="M50 75 L56.5 81.5 L50 92.5 L43.5 81.5Z" fill="#e8f7ff" stroke="#7356e0" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M43.5 81.5 H56.5 M50 75 L47.5 81.5 L50 92.5 L52.5 81.5Z" stroke="#a98bff" stroke-width=".9" fill="none"/>
    <path d="M39 74 L39.8 76.2 L42 77 L39.8 77.8 L39 80 L38.2 77.8 L36 77 L38.2 76.2Z M61 86 L61.7 88 L63.7 88.7 L61.7 89.4 L61 91.4 L60.3 89.4 L58.3 88.7 L60.3 88Z" fill="#fff"/>`,
};

export function avatar(look, beltColor = '#ffffff', { outfit = 'gi', mic = false } = {}) {
  const L = normLook(look);
  const out = '#b8afc7';
  const [skin, skinO] = SKINS[L.skin] || SKINS[0];
  const isWhiteBelt = beltColor.toLowerCase() === '#ffffff' || beltColor.toLowerCase() === '#fff';
  const beltStroke = isWhiteBelt ? '#b8afc7' : mixHex(beltColor, '#1f1224', 0.42);
  const beltShade = isWhiteBelt ? '#e8e2f2' : mixHex(beltColor, '#1f1224', 0.22);

  // Arme mit runder Schulter an (35,70) und (65,70), damit CSS-Animationen (Dojo & Ballett) exakt passen
  const armL = 'M35 70 Q24 80 26.5 92.5';
  const armR = 'M65 70 Q78 66 86.5 56.5';
  const drawArm = (d, base, baseO, shortSleeve = null, cuff = false) => {
    let res = `<path d="${d}" stroke="${baseO}" stroke-width="11.6" fill="none" stroke-linecap="round"/>
      <path d="${d}" stroke="${base}" stroke-width="7.4" fill="none" stroke-linecap="round"/>
      <path d="${d}" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".24"/>`;
    if (shortSleeve) {
      const [sc, so, sd] = shortSleeve;
      res += `<path d="${sd}" stroke="${so}" stroke-width="13.2" fill="none" stroke-linecap="round"/>
        <path d="${sd}" stroke="${sc}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    }
    if (cuff) {
      const isL = d === armL;
      res += isL
        ? `<path d="M22.5 89.5 Q26.5 91.5 30.5 89.5" stroke="${baseO}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
        : `<path d="M82.5 54 Q84.5 57.5 87.5 59.5" stroke="${baseO}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
    }
    return res;
  };

  // Beine (barfuß, Strumpfhose oder unter Rock)
  const bareLegs = (c, cO) => `
    <path d="M44 99 L42.2 131.5 M56 99 L57.8 131.5" stroke="${cO}" stroke-width="10.4" stroke-linecap="round"/>
    <path d="M44 99 L42.2 131.5 M56 99 L57.8 131.5" stroke="${c}" stroke-width="6.4" stroke-linecap="round"/>
    <path d="M43 114 L42.5 119 M57 114 L57.5 119" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity=".28"/>`;

  // Schuhe (Sneaker mit weißer Sohle & Kappe oder Gummistiefel)
  const [shoeC, shoeO] = SHOES[L.shoes] || SHOES.white;
  const sneakers = L.shoes === 'boots'
    ? `<path d="M35.5 121.5 H46.2 V133 Q46.2 137 41.5 137 H31.5 Q29.5 133.5 33.5 131 L35.5 130Z" fill="${shoeC}" stroke="${shoeO}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M35.5 124.5 H46.2 M31.5 135 H45.8" stroke="${shoeO}" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M38 126.5 V132" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".5"/>
      <path d="M53.8 121.5 H64.5 V130 L66.5 131 Q70.5 133.5 68.5 137 H58.5 Q53.8 137 53.8 133Z" fill="${shoeC}" stroke="${shoeO}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M53.8 124.5 H64.5 M54.2 135 H68.5" stroke="${shoeO}" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M61 126.5 V132" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".4"/>`
    : `<path d="M31 134.5 C31 129.8 36 128.5 42.5 129.5 C46.5 130 47.5 132.5 47 135.5 Q39 137.5 31 135.5Z" fill="${shoeC}" stroke="${shoeO}" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M31.8 134.8 Q39 136.4 46.5 134.8" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M32 133.5 Q34 130.5 37 131.5" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".65"/>
      <path d="M69 134.5 C69 129.8 64 128.5 57.5 129.5 C53.5 130 52.5 132.5 53 135.5 Q61 137.5 69 135.5Z" fill="${shoeC}" stroke="${shoeO}" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M53.5 134.8 Q61 136.4 68.2 134.8" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M68 133.5 Q66 130.5 63 131.5" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".65"/>
      ${L.shoes === 'gold' || L.shoes === 'purple' ? '<path d="M36 131.5 L36.6 133 L38 133.5 L36.6 134 L36 135.5 L35.4 134 L34 133.5 L35.4 133Z M64 131.5 L64.6 133 L66 133.5 L64.6 134 L64 135.5 L63.4 134 L62 133.5 L63.4 133Z" fill="#fff"/>' : ''}`;

  let cape = '';
  let legs, torso, sleeve = skin, sleeveO = skinO, shortL = null, shortR = null, armCuff = false;

  if (outfit === 'tutu') {
    const T = TUTUS[L.tutu] || TUTUS.pink;
    legs = `${bareLegs(T.tights, T.tightsO)}
      <path d="M39.5 125 L44.5 129.5 M44.5 125 L39.5 129.5 M55.5 125 L60.5 129.5 M60.5 125 L55.5 129.5" stroke="${T.bodyO}" stroke-width="1.2" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="40" cy="134.2" rx="7" ry="3.5" fill="${T.body}" stroke="${T.bodyO}" stroke-width="1.8"/>
      <ellipse cx="38" cy="133.2" rx="2.5" ry="1.1" fill="#fff" opacity=".45"/>
      <ellipse cx="60" cy="134.2" rx="7" ry="3.5" fill="${T.body}" stroke="${T.bodyO}" stroke-width="1.8"/>
      <ellipse cx="58" cy="133.2" rx="2.5" ry="1.1" fill="#fff" opacity=".45"/>`;
    torso = `
      <path d="M23 101 Q50 93 77 101 Q72 114 50 113 Q28 114 23 101Z" fill="${T.body}" stroke="${T.bodyO}" stroke-width="2" opacity=".75"/>
      <path d="M36 67 Q42 63 45 68 Q50 72 55 68 Q58 63 64 67 L61.5 98 L38.5 98Z" fill="${T.body}" stroke="${T.bodyO}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M56 67 L62 67 L60 97 L55 97Z" fill="rgba(0,0,0,.08)"/>
      <path d="M40 70 Q39 80 40 90" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".32"/>
      <path d="M20 100 Q50 86.5 80 100 Q76 110 65.5 107 Q58 114 50 108.5 Q42 114 34.5 107 Q24 110 20 100Z" fill="${T.skirt}" stroke="${T.bodyO}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M34 95 L30 105 M43 93 L41 107 M50 93 V107 M57 93 L59 107 M66 95 L70 105" stroke="${T.body}" stroke-width="1.3" stroke-linecap="round" opacity=".55"/>
      <path d="M25 99.5 Q50 90.5 75 99.5" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".75"/>
      <path d="M47 73 L50 75 L53 73 L52.2 76.8 L50 75.5 L47.8 76.8Z" fill="#fff" stroke="${T.bodyO}" stroke-width=".9" stroke-linejoin="round"/>`;
  } else if (outfit === 'casual') {
    const O = OUTFITS[L.casual] || OUTFITS.heart;
    const isLongSleeve = O.coat || O.scarf || O.dots || O.cape;
    if (isLongSleeve) {
      sleeve = O.shirt; sleeveO = O.shirtO; armCuff = true;
    } else {
      shortL = [O.shirt, O.shirtO, 'M35 70 Q30.5 74 28.5 78.5'];
      shortR = [O.shirt, O.shirtO, 'M65 70 Q71 68.5 75.5 66'];
    }
    if (O.cape) {
      cape = `<path d="M35 66 Q20 96 23 128 Q50 135 77 128 Q80 96 65 66Z" fill="${O.cape}" stroke="#9e201b" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M38 72 Q30 100 32 126 M62 72 Q70 100 68 126" stroke="#9e201b" stroke-width="1.5" fill="none" opacity=".35"/>`;
    }
    legs = O.skirt
      ? bareLegs(skin, skinO) + sneakers
      : `<path d="M36.5 99 L34 131.5 L46.2 131.5 L50 108.5 L53.8 131.5 L66 131.5 L63.5 99Z" fill="${O.legs}" stroke="${O.legsO}" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M58 100 L61 130.5 L65 130.5 L62.5 100Z" fill="rgba(0,0,0,.09)"/>
        <path d="M34.6 127.5 H45.8 M54.2 127.5 H65.4" stroke="${O.legsO}" stroke-width="1.5" opacity=".7"/>
        ${O.emblem === 'bolt' && !O.cape ? '<path d="M37 104 L35.2 126 M63 104 L64.8 126" stroke="#62cc5c" stroke-width="2" stroke-linecap="round"/>' : ''}
        ${sneakers}`;

    torso = `<path d="M33 67 Q50 61 67 67 L66.5 101 Q50 104.5 33.5 101Z" fill="${O.shirt}" stroke="${O.shirtO}" stroke-width="2.3" stroke-linejoin="round"/>
      <path d="M43 64.5 Q50 69.5 57 64.5" stroke="${O.shirtO}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
    if (O.dots) {
      torso += [[39, 73], [59, 72], [44, 96], [61, 93], [38, 87], [59, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${O.dots}"/>`).join('')
        + `<path d="M42 65 L47 71 L50 67 L53 71 L58 65" fill="#fff" stroke="${O.shirtO}" stroke-width="1.3" stroke-linejoin="round"/>`;
    }
    if (O.coat) {
      torso += `<path d="M32 67 Q50 61 68 67 L71 116 Q50 120 29 116Z" fill="${O.shirt}" stroke="${O.shirtO}" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M41 64 L48 72 L50 68 L52 72 L59 64" fill="#ffe680" stroke="${O.shirtO}" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M50 68 V117" stroke="${O.shirtO}" stroke-width="2"/>
        ${[77, 88, 99].map((y) => `<circle cx="54.2" cy="${y}" r="2.1" fill="#ff9a2e" stroke="${O.shirtO}" stroke-width="1.1"/>`).join('')}
        <rect x="34" y="99" width="10" height="9" rx="2.5" fill="#ffe680" stroke="${O.shirtO}" stroke-width="1.5"/>
        <rect x="56" y="99" width="10" height="9" rx="2.5" fill="#ffe680" stroke="${O.shirtO}" stroke-width="1.5"/>`;
    }
    if (O.sailor) {
      torso += `<path d="M35 66 L50 85 L65 66 L60 63.5 L50 76.5 L40 63.5Z" fill="#2f4a8a" stroke="#1e3264" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M39 67 L50 81 L61 67" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round"/>
        <path d="M46.5 81 L50 93 L53.5 81Z" fill="#ff5a5a" stroke="#c92a2a" stroke-width="1.2" stroke-linejoin="round"/>
        <circle cx="50" cy="82" r="2.2" fill="#ff7a7a" stroke="#c92a2a" stroke-width="1"/>`;
    }
    if (O.stripes) {
      torso += `<path d="M34 73.5 H66 M34 81 H66 M34 88.5 H66 M34 96 H66" stroke="${O.stripes}" stroke-width="3.3" stroke-linecap="round"/>
        <path d="M33 67 Q50 61 67 67 L66.5 101 Q50 104.5 33.5 101Z" fill="none" stroke="${O.shirtO}" stroke-width="2.3" stroke-linejoin="round"/>`;
    }
    if (O.cape) {
      torso += `<rect x="33.5" y="95" width="33" height="5.5" rx="2" fill="#ffd23b" stroke="#d99600" stroke-width="1.4"/>
        <circle cx="50" cy="97.8" r="3" fill="#ffe680" stroke="#d99600" stroke-width="1.2"/>`;
    }
    if (O.overall) {
      torso += `<path d="M41.5 78 L39.5 65.5 M58.5 78 L60.5 65.5" stroke="${O.legsO}" stroke-width="5.6" stroke-linecap="round"/>
        <path d="M41.5 78 L39.5 65.5 M58.5 78 L60.5 65.5" stroke="${O.legs}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M39 76 H61 L63 93 H37Z" fill="${O.legs}" stroke="${O.legsO}" stroke-width="2" stroke-linejoin="round"/>
        <path d="M34 91.5 H66 L66 102 Q50 105 34 102Z" fill="${O.legs}" stroke="${O.legsO}" stroke-width="2" stroke-linejoin="round"/>
        <rect x="44" y="81" width="12" height="8" rx="2.5" fill="rgba(255,255,255,.18)" stroke="${O.legsO}" stroke-width="1.3"/>
        <circle cx="41.5" cy="78" r="1.9" fill="#ffd23b" stroke="#d99600" stroke-width=".9"/>
        <circle cx="58.5" cy="78" r="1.9" fill="#ffd23b" stroke="#d99600" stroke-width=".9"/>`;
    } else if (O.emblem) {
      torso += EMBLEMS[O.emblem];
    }
    if (O.skirt) {
      if (O.long) {
        torso += `<path d="M33.5 96 Q50 90.5 66.5 96 L81 128 Q50 138 19 128Z" fill="${O.skirt}" stroke="${O.skirtO}" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M38 98 L29 127 M50 96 V131 M62 98 L71 127" stroke="${O.skirtO}" stroke-width="1.2" opacity=".32"/>
          <path d="M22.5 123 Q50 132.5 77.5 123" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".68"/>`;
      } else {
        torso += `<path d="M32 96 Q50 90.5 68 96 L77 116.5 Q50 126 23 116.5Z" fill="${O.skirt}" stroke="${O.skirtO}" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M40 97 L34 117 M50 96 V119 M60 97 L66 117" stroke="${O.skirtO}" stroke-width="1.3" opacity=".4"/>
          <path d="M25.5 113 Q50 121.5 74.5 113" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".65"/>`;
      }
      if (O.fin) {
        torso += `<path d="M21 127 C11 132 10 139 22 138.5 L37 132 M79 127 C89 132 90 139 78 138.5 L63 132" fill="${O.shirt}" stroke="${O.skirtO}" stroke-width="2" stroke-linejoin="round"/>
          ${[[38, 106], [50, 109], [62, 106], [33, 116], [44, 119], [56, 119], [67, 116]].map(([x, y]) =>
            `<path d="M${x - 4.2} ${y} Q${x} ${y + 5.2} ${x + 4.2} ${y}" stroke="#fff" stroke-width="1.3" fill="none" opacity=".55"/>`
          ).join('')}`;
      }
      if (O.rainbow) {
        torso += O.long
          ? `<path d="M27.5 110 Q50 118.5 72.5 110" stroke="#ff8cc6" stroke-width="3.2" fill="none"/><path d="M25.5 115.5 Q50 124.5 74.5 115.5" stroke="#ffd23b" stroke-width="3.2" fill="none"/><path d="M23.5 121 Q50 130 76.5 121" stroke="#5aa9ff" stroke-width="3.2" fill="none"/>`
          : `<path d="M28 104.5 Q50 112 72 104.5" stroke="#ffd23b" stroke-width="3.2" fill="none"/><path d="M26 109.5 Q50 117.5 74 109.5" stroke="#62cc5c" stroke-width="3.2" fill="none"/><path d="M24.5 114.5 Q50 122.5 75.5 114.5" stroke="#4fb3ff" stroke-width="3" fill="none"/>`;
      }
    }
  } else {
    // Karate-Gi mit überlappendem Kragen, Falten, verknotetem Gürtel und barfuß
    sleeve = '#fff'; sleeveO = out; armCuff = true;
    legs = `
      <path d="M36 99 L32.5 131.5 L46.5 131.5 L50 108 L53.5 131.5 L67.5 131.5 L64 99Z" fill="#fff" stroke="${out}" stroke-width="2.3" stroke-linejoin="round"/>
      <path d="M58 101 L61 130.5 L66 130.5 L63 101Z" fill="#ebe5f3"/>
      <path d="M35 127.5 H45.5 M54.5 127.5 H65 M39 116 Q42 117.5 44 116 M56 116 Q58 117.5 61 116" stroke="${out}" stroke-width="1.3" fill="none" stroke-linecap="round"/>
      <ellipse cx="39" cy="134.2" rx="7.2" ry="3.5" fill="${skin}" stroke="${skinO}" stroke-width="1.8"/>
      <ellipse cx="61" cy="134.2" rx="7.2" ry="3.5" fill="${skin}" stroke="${skinO}" stroke-width="1.8"/>
      <path d="M34 134.8 Q35 132.5 36.2 134.8 M63.8 134.8 Q65 132.5 66 134.8" stroke="${skinO}" stroke-width="1.1" fill="none"/>`;
    torso = `
      <path d="M32 67 Q50 60.5 68 67 L66.5 102 Q50 105 33.5 102Z" fill="#fff" stroke="${out}" stroke-width="2.3" stroke-linejoin="round"/>
      <path d="M58 67 L66.5 68 L65.5 101 L59 101Z" fill="#ebe5f3"/>
      <path d="M40.5 64 L54.5 87 M59.5 64 L49 82" stroke="${out}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M40.5 64 L54.5 87 M59.5 64 L49 82" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M35 94.5 H65" stroke="#d8d0e5" stroke-width="2" opacity=".7"/>
      <path d="M48 93 L42.5 108.5 L47 109.5 L50.5 95Z" fill="${beltColor}" stroke="${beltStroke}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M52 93 L57.5 108.5 L53 109.5 L49.5 95Z" fill="${beltColor}" stroke="${beltStroke}" stroke-width="1.6" stroke-linejoin="round"/>
      <rect x="32.5" y="86.5" width="35" height="7.5" rx="2.8" fill="${beltColor}" stroke="${beltStroke}" stroke-width="1.7"/>
      <path d="M34 92 H66" stroke="${beltShade}" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M35 88.5 H65" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".35"/>
      <rect x="46" y="85.8" width="8" height="9" rx="3" fill="${beltColor}" stroke="${beltStroke}" stroke-width="1.7"/>
      <path d="M47.8 88 H52.2" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".38"/>`;
  }

  // Mikrofon für die Singbühne (glänzender Gitterkopf & Griff)
  const micSvg = mic ? `<g transform="rotate(-26 88.5 53)">
    <rect x="85.8" y="49" width="5.4" height="16.5" rx="2.4" fill="#4f3e59" stroke="#2c2033" stroke-width="1.6"/>
    <rect x="85.8" y="51" width="5.4" height="3" fill="#ff7eb6"/>
    <circle cx="88.5" cy="44.8" r="6.6" fill="#e6dff0" stroke="#7a6a8a" stroke-width="1.8"/>
    <path d="M82.4 44.8 H94.6" stroke="#8a7a9a" stroke-width="1.8"/>
    <path d="M84.5 40.5 Q88.5 43 92.5 40.5 M84.5 48.5 Q88.5 46 92.5 48.5" stroke="#9e8fb0" stroke-width="1.1" fill="none"/>
    <ellipse cx="86.3" cy="42.2" rx="2" ry="1.3" fill="#fff" opacity=".8" transform="rotate(-25 86.3 42.2)"/>
  </g>` : '';

  // Niedliche Hände mit kleinem Daumen
  const handL = `<g>
    <circle cx="26.5" cy="94.5" r="5" fill="${skin}" stroke="${skinO}" stroke-width="1.8"/>
    <ellipse cx="30.2" cy="93.2" rx="2.2" ry="1.6" fill="${skin}" stroke="${skinO}" stroke-width="1.5" transform="rotate(-25 30.2 93.2)"/>
  </g>`;
  const handR = `<g>
    <ellipse cx="88.5" cy="54" rx="4.4" ry="5.6" fill="${skin}" stroke="${skinO}" stroke-width="1.8" transform="rotate(32 88.5 54)"/>
    <ellipse cx="85" cy="51.2" rx="1.8" ry="2.6" fill="${skin}" stroke="${skinO}" stroke-width="1.5" transform="rotate(-18 85 51.2)"/>
  </g>`;

  // Hals mit sanftem Kinnschatten
  const neck = `<rect x="45.8" y="58.5" width="8.4" height="9.5" rx="3.5" fill="${skin}" stroke="${skinO}" stroke-width="1.8"/>
    <path d="M46.5 62.5 Q50 65.5 53.5 62.5" stroke="${skinO}" stroke-width="2" fill="none" opacity=".55"/>`;

  return svg(`
    <ellipse cx="50" cy="136.5" rx="25" ry="3.8" fill="rgba(58,42,53,.13)"/>
    ${cape}
    ${hairBack(L)}
    ${legs}
    <g class="arm-l">${drawArm(armL, sleeve, sleeveO, shortL, armCuff)}${handL}</g>
    ${torso}
    ${outfit === 'casual' ? `<path d="M40 66 Q44 84 68 96" stroke="#93532f" stroke-width="4" fill="none"/>
      <path d="M40 66 Q44 84 68 96" stroke="#ffd398" stroke-width="2" fill="none"/>
      <g transform="translate(67 99) rotate(9)">
        <rect x="-12" y="-10" width="24" height="21" rx="6" fill="#a55931" stroke="#693b2c" stroke-width="2"/>
        <rect x="-10" y="-8" width="20" height="17" rx="5" fill="#fff1d2" stroke="#edb56e" stroke-dasharray="2 1.5"/>
        <g transform="scale(.17)">${flowerHead()}</g>
      </g>` : ''}
    <g class="arm-r">${drawArm(armR, sleeve, sleeveO, shortR, armCuff)}${micSvg}${handR}</g>
    <path d="M58 67 Q66.5 69 66.5 81 L66 101 L60 101 Q62.5 84 58 67Z" fill="rgba(42,26,53,.07)"/>
    <path d="M38 69 Q36.5 77 37.5 85" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".28"/>
    ${neck}
    ${headFront(L)}
    ${outfit === 'casual' && (OUTFITS[L.casual] || {}).scarf ? `<path d="M36 61.5 Q50 69.5 64 61.5 L65 69 Q50 77.5 35 69Z" fill="${OUTFITS[L.casual].scarf}" stroke="#2275c9" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M55 67 L60.5 85.5 L53.5 86 L51 69Z" fill="${OUTFITS[L.casual].scarf}" stroke="#2275c9" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M42 66.5 L40.5 72 M50 68 V74 M54 78 H58.5 M54.5 86 V88.5 M57 86 V88.5 M59.5 85.5 V88" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>` : ''}`, { vb: '0 -8 100 148', par: 'xMidYMax meet' });
}

// ---------- Kleinteile & Icons ----------
// Emmis Sonnenblume vom App-Symbol, auch im Kleinformat.
function flowerHead() {
  return `<g fill="#ffd23b" stroke="#dc9000" stroke-width="3">
    ${Array.from({ length: 12 }, (_, i) => `<ellipse cy="-30" rx="11" ry="17" transform="rotate(${i * 30})"/>`).join('')}
    <circle r="23" fill="#bb803e" stroke="#875124"/>
  </g>${face(0, 0, 1.2)}`;
}
export const sunflowerMark = () => svg(flowerHead(), { vb: '-50 -50 100 100', cls: 'sunflower-mark' });

export const hammer = () => svg(`
  <g transform="rotate(38 50 50)" stroke-width="5" stroke-linejoin="round">
    <rect x="41" y="24" width="18" height="70" rx="7" fill="#edb568" stroke="#89542f"/>
    <path d="M17 11 H65 Q88 11 89 40 L66 30 L59 38 H17Z" fill="#a2afc6" stroke="#534965"/>
    <path d="M26 19 H58" stroke="#fff" stroke-linecap="round"/>
  </g>`);

export const star = () => svg(`
  <path d="M50 8 C53 8 59 27 62 32 C67 34 89 35 90 38 C91 41 74 54 71 59 C71 65 78 85 75 87 C72 89 55 76 50 74 C45 76 28 89 25 87 C22 85 29 65 29 59 C26 54 9 41 10 38 C11 35 33 34 38 32 C41 27 47 8 50 8Z" fill="#ffd644" stroke="#d98e00" stroke-width="5.5" stroke-linejoin="round"/>
  <path d="M50 74 C55 76 72 89 75 87 C78 85 71 65 71 59 C74 54 91 41 90 38 L50 53Z" fill="#f5b300" opacity=".45"/>
  <path d="M50 18 L57 35 L74 37 L61 48 L64 64 L50 56 L36 64 L39 48 L26 37 L43 35Z" fill="#fff2a6" opacity=".35"/>
  <ellipse cx="42" cy="39" rx="7" ry="3.8" fill="#fff" opacity=".75" transform="rotate(-32 42 39)"/>
  <circle cx="34" cy="46" r="2.2" fill="#fff" opacity=".7"/>`);

export const drop = () => svg(`
  <path d="M50 7 C50 7 18 44 18 64 A32 32 0 0 0 82 64 C82 44 50 7 50 7Z" fill="#4fb3ff" stroke="#2279c9" stroke-width="5.5" stroke-linejoin="round"/>
  <path d="M62 24 C73 39 79 52 79 64 A29 29 0 0 1 36 89 C52 93 74 82 77 63 C78 51 70 36 62 24Z" fill="#2991eb" opacity=".55"/>
  <path d="M31 74 A21 21 0 0 0 58 84 A24 24 0 0 1 31 74Z" fill="#a8e0ff" opacity=".65"/>
  <ellipse cx="36" cy="54" rx="5.5" ry="11" fill="#fff" opacity=".72" transform="rotate(14 36 54)"/>
  <circle cx="33" cy="69" r="3" fill="#fff" opacity=".65"/>`);

export const beltIcon = (color) => {
  const s = color.toLowerCase() === '#ffffff' ? '#bfb6cc' : 'rgba(0,0,0,.28)';
  return svg(`
    <path d="M44 26 L30 46 L40 48 L50 30Z" fill="${color}" stroke="${s}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M56 26 L70 46 L60 48 L50 30Z" fill="${color}" stroke="${s}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M42 29 L33 45 M58 29 L67 45" stroke="rgba(0,0,0,.15)" stroke-width="1.5" stroke-linecap="round"/>
    <rect x="3" y="13" width="94" height="17" rx="5.5" fill="${color}" stroke="${s}" stroke-width="2.6"/>
    <path d="M7 24 H93" stroke="rgba(0,0,0,.12)" stroke-width="4" stroke-linecap="round"/>
    <path d="M8 17 H92" stroke="#fff" stroke-width="2" opacity=".32" stroke-linecap="round"/>
    <rect x="39" y="9" width="22" height="25" rx="6.5" fill="${color}" stroke="${s}" stroke-width="2.6"/>
    <path d="M43 13 H57" stroke="#fff" stroke-width="2.2" opacity=".35" stroke-linecap="round"/>
    <path d="M43 29 H57" stroke="rgba(0,0,0,.16)" stroke-width="2.2" stroke-linecap="round"/>`, { vb: '0 0 100 50' });
};

export const wateringCan = () => svg(`
  <path d="M26 39 C26 16 39 12 51 12 C63 12 72 18 72 35" stroke="#d9488b" stroke-width="10" fill="none" stroke-linecap="round"/>
  <path d="M26 39 C26 16 39 12 51 12 C63 12 72 18 72 35" stroke="#ff82bd" stroke-width="5.2" fill="none" stroke-linecap="round"/>
  <path d="M30 28 C33 18 42 14 52 14" stroke="#ffc6e2" stroke-width="2" fill="none" stroke-linecap="round" opacity=".75"/>
  <path d="M67 50 Q78 44 87 30 L92 35 Q82 53 70 62Z" fill="#6bc2ff" stroke="#2c82cc" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M71 56 Q81 49 90 34 L92 35 Q82 53 70 62Z" fill="#3b9be8" opacity=".45"/>
  <ellipse cx="89" cy="30" rx="5.2" ry="8.8" fill="#8fd4ff" stroke="#2c82cc" stroke-width="2.6" transform="rotate(42 89 30)"/>
  <circle cx="88" cy="28" r="1.2" fill="#2c82cc"/><circle cx="91" cy="31" r="1.2" fill="#2c82cc"/><circle cx="87" cy="32" r="1.2" fill="#2c82cc"/>
  <path d="M94 18 C94 18 91.5 21.8 91.5 23.2 A2.5 2.5 0 0 0 96.5 23.2 C96.5 21.8 94 18 94 18Z" fill="#4fb3ff"/>
  <path d="M22 36 L74 36 L69 84 C68 90 29 90 27 84Z" fill="#ff9ccb" stroke="#d9488b" stroke-width="3" stroke-linejoin="round"/>
  <path d="M62 37 L73 37 L68 84 C67 87 59 88 54 88 C60 82 62 60 62 37Z" fill="#eb6ba8" opacity=".5"/>
  <ellipse cx="48" cy="36" rx="26" ry="5.5" fill="#ffc4e1" stroke="#d9488b" stroke-width="2.8"/>
  <ellipse cx="48" cy="36" rx="18" ry="2.8" fill="#d9488b" opacity=".35"/>
  <path d="M29 46 L27 74" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".55"/>
  <circle cx="29" cy="79" r="1.8" fill="#fff" opacity=".55"/>
  ${face(48, 62, 0.95)}`);

export const basket = () => svg(`
  <path d="M26 46 C26 11 74 11 74 46" stroke="#9c561e" stroke-width="10.5" fill="none" stroke-linecap="round"/>
  <path d="M26 46 C26 11 74 11 74 46" stroke="#de9147" stroke-width="5.5" fill="none" stroke-linecap="round"/>
  <path d="M32 34 C36 18 52 14 62 20" stroke="#ffd49e" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>
  <path d="M56 46 L67 24 M63 31 L73 25 M64 32 L58 21" stroke="#2f8f3a" stroke-width="3.6" stroke-linecap="round"/>
  <path d="M52 46 Q60 32 68 46Z" fill="#ff9636" stroke="#c95b12" stroke-width="2.4" stroke-linejoin="round"/>
  <circle cx="38" cy="42" r="12.5" fill="#ff5a4e" stroke="#c92e24" stroke-width="2.6"/>
  <ellipse cx="33" cy="37" rx="3.5" ry="2.2" fill="#fff" opacity=".5" transform="rotate(-30 33 37)"/>
  <circle cx="51" cy="44" r="9" fill="#ffd23b" stroke="#d48c00" stroke-width="2.4"/>
  <path d="M16 48 L84 48 L75 84 C73 91 27 91 25 84Z" fill="#ffb86b" stroke="#b56422" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M64 49 L82 49 L74 84 C72 88 60 89 54 89 C63 82 65 65 64 49Z" fill="#e08938" opacity=".45"/>
  <path d="M20 60 H80 M23 72 H77 M35 49 L38 87 M50 49 V88 M65 49 L62 87" stroke="#c4722b" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>
  <rect x="12" y="42" width="76" height="11" rx="5.5" fill="#ffc982" stroke="#b56422" stroke-width="3"/>
  <path d="M19 46 H81" stroke="#fff3db" stroke-width="2" stroke-linecap="round" opacity=".65"/>`);

export const sproutIcon = () => svg(`
  <path d="M12 80 Q50 64 88 80 L88 92 Q50 96 12 92Z" fill="#a8754d" stroke="#6b4022" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M14 85 Q50 78 86 85 L86 91 Q50 94 14 91Z" fill="#7d4f2e" opacity=".45"/>
  <circle cx="30" cy="83" r="2.2" fill="#6b4022" opacity=".45"/><circle cx="66" cy="84" r="2.6" fill="#6b4022" opacity=".45"/><circle cx="48" cy="88" r="1.8" fill="#6b4022" opacity=".4"/>
  <path d="M50 77 Q49 58 50 43" stroke="#2d8036" stroke-width="8" stroke-linecap="round" fill="none"/>
  <path d="M50 77 Q49 58 50 43" stroke="#54bd50" stroke-width="4" stroke-linecap="round" fill="none"/>
  <path d="M50 51 C38 30 20 26 16 39 C14 51 32 61 50 51Z" fill="#62cc5c" stroke="#2b8234" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M18 42 C24 51 37 56 50 51 C38 50 26 47 18 42Z" fill="#3da342" opacity=".45"/>
  <path d="M24 38 Q35 42 46 49" stroke="#2b8234" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".6"/>
  <ellipse cx="29" cy="36" rx="5.5" ry="2.2" fill="#b7f5a6" opacity=".65" transform="rotate(14 29 36)"/>
  <path d="M50 46 C61 23 80 19 85 32 C88 45 69 56 50 46Z" fill="#62cc5c" stroke="#2b8234" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M83 36 C77 45 64 51 50 46 C63 45 75 41 83 36Z" fill="#3da342" opacity=".45"/>
  <path d="M77 32 Q65 37 54 44" stroke="#2b8234" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".6"/>
  <ellipse cx="70" cy="29" rx="5.5" ry="2.2" fill="#b7f5a6" opacity=".65" transform="rotate(-18 70 29)"/>
  <circle cx="50" cy="40" r="4.5" fill="#9eed88" stroke="#2b8234" stroke-width="2.4"/>`);

export const dojoIcon = () => svg(`
  <rect x="13" y="83" width="74" height="9" rx="3.5" fill="#d9d2df" stroke="#8f839e" stroke-width="2.6"/>
  <rect x="19" y="42" width="62" height="42" rx="2" fill="#fff6e6" stroke="#b37d44" stroke-width="3"/>
  <rect x="65" y="44" width="14" height="38" fill="#f0dfc2" opacity=".6"/>
  <rect x="24" y="48" width="16" height="22" rx="1.5" fill="#fffdf8" stroke="#c98e52" stroke-width="2.2"/>
  <path d="M32 48 V70 M24 59 H40" stroke="#c98e52" stroke-width="1.6"/>
  <rect x="60" y="48" width="16" height="22" rx="1.5" fill="#fffdf8" stroke="#c98e52" stroke-width="2.2"/>
  <path d="M68 48 V70 M60 59 H76" stroke="#c98e52" stroke-width="1.6"/>
  <path d="M43 84 V56 Q50 51 57 56 V84Z" fill="#c98e52" stroke="#8a5a2b" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M50 54 V84" stroke="#8a5a2b" stroke-width="1.8"/>
  <path d="M6 42 Q26 32 50 12 Q74 32 94 42 Q76 47 50 45 Q24 47 6 42Z" fill="#e84c42" stroke="#a62420" stroke-width="3" stroke-linejoin="round"/>
  <path d="M14 43 Q50 40 86 43 Q76 46 50 45 Q24 46 14 43Z" fill="#a62420" opacity=".4"/>
  <path d="M24 35 Q36 26 48 17" stroke="#ff968a" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".55"/>
  <path d="M38 14 Q50 8 62 14 L59 19 Q50 15 41 19Z" fill="#ffd23b" stroke="#c98600" stroke-width="2.2" stroke-linejoin="round"/>
  <circle cx="50" cy="33" r="6.5" fill="#3a2a35" stroke="#ffd23b" stroke-width="2"/>
  <path d="M46 33 H54" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>`);

export const iconSound = () => svg(`
  <path d="M16 40 C16 36 19 34 23 34 L35 34 L53 18 C56 15 60 18 60 22 L60 78 C60 82 56 85 53 82 L35 66 L23 66 C19 66 16 64 16 60Z" fill="#9b7bff" stroke="#6445cc" stroke-width="4" stroke-linejoin="round"/>
  <path d="M20 55 L36 55 L58 75 L58 78 C58 80 56 82 54 81 L35 64 L22 64 C20 64 18 62 18 60Z" fill="#7c5ce0" opacity=".5"/>
  <path d="M23 39 L36 39 L52 25" stroke="#cbb8ff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/>
  <path d="M69 35 Q79 50 69 65" stroke="#6445cc" stroke-width="6.5" fill="none" stroke-linecap="round"/>
  <path d="M78 24 Q93 50 78 76" stroke="#9b7bff" stroke-width="6.5" fill="none" stroke-linecap="round"/>`);

export const iconMute = () => svg(`
  <path d="M16 40 C16 36 19 34 23 34 L35 34 L53 18 C56 15 60 18 60 22 L60 78 C60 82 56 85 53 82 L35 66 L23 66 C19 66 16 64 16 60Z" fill="#d5cae8" stroke="#8f80ad" stroke-width="4" stroke-linejoin="round"/>
  <path d="M23 39 L36 39 L52 25" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".65"/>
  <path d="M69 37 L89 63 M89 37 L69 63" stroke="#d9365b" stroke-width="9" stroke-linecap="round"/>
  <path d="M69 37 L89 63 M89 37 L69 63" stroke="#ff668c" stroke-width="4.5" stroke-linecap="round"/>`);

export const iconLock = () => svg(`
  <path d="M32 46 V32 C32 14 68 14 68 32 V46" stroke="#7f709e" stroke-width="11" fill="none" stroke-linecap="round"/>
  <path d="M32 46 V32 C32 14 68 14 68 32 V46" stroke="#c8bedb" stroke-width="5.5" fill="none" stroke-linecap="round"/>
  <rect x="20" y="41" width="60" height="47" rx="13" fill="#d7cceb" stroke="#8575a6" stroke-width="4"/>
  <path d="M65 43 H70 C75 43 78 46 78 52 V76 C78 82 74 86 67 86 H52 C61 81 65 65 65 43Z" fill="#b7a7d4" opacity=".55"/>
  <path d="M29 48 H56" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".7"/>
  <circle cx="50" cy="60" r="6.5" fill="#6b5b8c"/>
  <path d="M47 64 L45.5 76 H54.5 L53 64Z" fill="#6b5b8c" stroke-linejoin="round"/>`);

export const iconSpeaker = () => svg(`
  <path d="M16 40 C16 36 19 34 23 34 L35 34 L53 18 C56 15 60 18 60 22 L60 78 C60 82 56 85 53 82 L35 66 L23 66 C19 66 16 64 16 60Z" fill="#ff96cb" stroke="#d9488b" stroke-width="4" stroke-linejoin="round"/>
  <path d="M20 55 L36 55 L58 75 L58 78 C58 80 56 82 54 81 L35 64 L22 64 C20 64 18 62 18 60Z" fill="#eb6aa8" opacity=".5"/>
  <path d="M23 39 L36 39 L52 25" stroke="#ffd4eb" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
  <path d="M69 35 Q79 50 69 65" stroke="#d9488b" stroke-width="6.5" fill="none" stroke-linecap="round"/>
  <path d="M78 24 Q93 50 78 76" stroke="#ff7eb6" stroke-width="6.5" fill="none" stroke-linecap="round"/>`);

export const bolt = () => svg(`
  <path d="M59 6 L20 55 C19 57 20 59 23 59 L45 59 L37 92 C36 95 40 96 42 93 L80 43 C81 41 80 39 77 39 L55 39 L63 8 C64 5 61 4 59 6Z" fill="#ffd644" stroke="#d98900" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M53 41 L76 41 L40 90 L47 57Z" fill="#f5a800" opacity=".45"/>
  <path d="M56 16 L30 51" stroke="#fff7c2" stroke-width="3.5" stroke-linecap="round" opacity=".8"/>`);

export const sun = () => svg(`
  <circle cx="50" cy="50" r="37" fill="#ffe66d" opacity=".28"/>
  <g class="rays">
    ${Array.from({ length: 12 }, (_, i) => i % 2 === 0
      ? `<path d="M46 15 Q50 2 54 15Z" fill="#ffbe2e" stroke="#e09400" stroke-width="1.6" stroke-linejoin="round" transform="rotate(${i * 30} 50 50)"/>`
      : `<path d="M47 18 Q50 8 53 18Z" fill="#ffd94a" stroke="#e09400" stroke-width="1.4" stroke-linejoin="round" transform="rotate(${i * 30} 50 50)"/>`).join('')}
  </g>
  <circle cx="50" cy="50" r="29" fill="#ffe359" stroke="#e69b00" stroke-width="3"/>
  <path d="M72 32 A28 28 0 0 1 32 72 A26 26 0 0 0 72 32Z" fill="#ffbf1f" opacity=".55"/>
  <ellipse cx="38" cy="34" rx="8" ry="4.5" fill="#fff" opacity=".55" transform="rotate(-32 38 34)"/>
  ${face(50, 50, 1.25)}`);

export const hills = () => svg(`
  <defs>
    <linearGradient id="art-h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8ecc2"/><stop offset="1" stop-color="#b9d99f"/></linearGradient>
    <linearGradient id="art-h2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3dfa8"/><stop offset="1" stop-color="#9cc586"/></linearGradient>
    <linearGradient id="art-h3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b4d898"/><stop offset="1" stop-color="#a9cf89"/></linearGradient>
  </defs>
  <path d="M0 64 Q12 38 25 49 Q38 26 53 45 Q67 21 82 41 Q92 29 100 39 L100 100 L0 100Z" fill="#cfe9f2" opacity=".75"/>
  <path d="M0 70 Q15 29 36 51 Q56 19 76 47 Q90 31 100 45 L100 100 L0 100Z" fill="url(#art-h1)"/>
  <path d="M6 54 Q18 33 34 49 M44 38 Q56 22 72 44" stroke="#e4f7cf" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".7"/>
  <path d="M0 82 Q25 48 51 70 Q76 50 100 68 L100 100 L0 100Z" fill="url(#art-h2)"/>
  <path d="M8 74 Q26 51 46 67 M62 63 Q77 52 95 65" stroke="#d4f2b8" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".65"/>
  <path d="M0 91 Q48 73 100 89 L100 100 L0 100Z" fill="url(#art-h3)"/>
  <circle cx="18" cy="78" r="1.2" fill="#fff7b8" opacity=".9"/><circle cx="24" cy="82" r="1.1" fill="#ffb8dc" opacity=".9"/>
  <circle cx="72" cy="76" r="1.2" fill="#fff7b8" opacity=".9"/><circle cx="80" cy="80" r="1.1" fill="#ffd23b" opacity=".85"/>`, { par: 'none' });

export const fence = (wide = false) => {
  const width = wide ? 660 : 400;
  let p = '';
  for (let x = 2; x < width; x += 22) {
    p += `<path d="M${x} 46 L${x} 14 Q${x} 12 ${x + 7} 6 Q${x + 14} 12 ${x + 14} 14 L${x + 14} 46Z" fill="#fff7eb" stroke="#cfa97c" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M${x + 9.5} 10 L${x + 13} 14 L${x + 13} 45 L${x + 9.5} 45Z" fill="#ebd6b7" opacity=".65"/>
      <circle cx="${x + 7}" cy="21.5" r="1.3" fill="#c79e6e"/><circle cx="${x + 7}" cy="37.5" r="1.3" fill="#c79e6e"/>`;
  }
  return svg(`
    <rect x="0" y="18" width="${width}" height="7" rx="3" fill="#f3dfc4" stroke="#cfa97c" stroke-width="2"/>
    <rect x="0" y="22.5" width="${width}" height="2.2" fill="#dec29b" opacity=".7"/>
    <rect x="0" y="34" width="${width}" height="7" rx="3" fill="#f3dfc4" stroke="#cfa97c" stroke-width="2"/>
    <rect x="0" y="38.5" width="${width}" height="2.2" fill="#dec29b" opacity=".7"/>
    ${p}`, { vb: `0 0 ${width} 50`, par: wide ? 'none' : 'xMinYMax slice' });
};

export const boardHalf = (side) => {
  const body = side === 'l'
    ? `<path d="M4 9 Q4 6 8 6 L100 6 L94 26 L102 46 L95 66 L100 94 L8 94 Q4 94 4 91Z" fill="#f0c48a" stroke="#a66f35" stroke-width="4" stroke-linejoin="round"/>
       <path d="M7 10 H97 L95 16 H7Z" fill="#fae2ba" opacity=".7"/>
       <path d="M7 84 H97 L98 92 H7Z" fill="#d49852" opacity=".65"/>
       <path d="M14 26 Q48 20 84 28 M12 58 Q44 66 86 56 M16 76 Q52 72 82 78" stroke="#cc914e" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".7"/>
       <ellipse cx="22" cy="70" rx="6" ry="3" fill="none" stroke="#c48540" stroke-width="2" opacity=".55"/>`
    : `<path d="M0 6 L92 6 Q96 6 96 9 L96 91 Q96 94 92 94 L0 94 L-5 66 L2 46 L-6 26Z" fill="#f0c48a" stroke="#a66f35" stroke-width="4" stroke-linejoin="round"/>
       <path d="M2 10 H93 V16 H0Z" fill="#fae2ba" opacity=".7"/>
       <path d="M2 84 H93 V92 H2Z" fill="#d49852" opacity=".65"/>
       <path d="M12 28 Q50 22 86 26 M10 56 Q48 64 88 58 M14 78 Q50 74 84 76" stroke="#cc914e" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".7"/>
       <ellipse cx="78" cy="24" rx="5.5" ry="2.8" fill="none" stroke="#c48540" stroke-width="2" opacity=".55"/>`;
  return svg(body, { vb: '0 0 100 100', par: 'none' });
};

export const appIcon = () => svg(`
  <rect width="100" height="100" fill="#a8deff"/>
  <path d="M0 44 Q50 34 100 44 L100 100 L0 100Z" fill="#d6f1ff"/>
  <circle cx="18" cy="18" r="12" fill="#ffe359" opacity=".9"/>
  <path d="M68 22 A8 8 0 0 1 82 20 A6 6 0 0 1 90 27 H65 A5 5 0 0 1 68 22Z" fill="#fff" opacity=".85"/>
  <path d="M0 68 Q30 52 62 66 Q82 56 100 66 L100 100 L0 100Z" fill="#9ce079"/>
  <path d="M0 76 Q50 62 100 76 L100 100 L0 100Z" fill="#7ec958"/>
  <ellipse cx="50" cy="80" rx="18" ry="4" fill="#5da63b" opacity=".4"/>
  <g transform="translate(14 11) scale(.72)">${PLANT_ART.sunflower()}</g>`);

// ---------- Vokabel-Bilder ----------
const O = (c) => `stroke="${c}" stroke-width="2.6" stroke-linejoin="round"`;
const THINGS = {
  cat: () => `
    <path d="M27 45 L22 16 Q25 14 47 32Z" fill="#ffb366" ${O('#c97428')}/>
    <path d="M73 45 L78 16 Q75 14 53 32Z" fill="#ffb366" ${O('#c97428')}/>
    <path d="M29 39 L27 23 L41 34Z" fill="#ffc2d8"/><path d="M71 39 L73 23 L59 34Z" fill="#ffc2d8"/>
    <path d="M21 58 C20 40 33 31 50 31 C67 31 80 40 79 58 C84 62 82 70 74 73 C68 82 59 85 50 85 C41 85 32 82 26 73 C18 70 16 62 21 58Z" fill="#ffb366" ${O('#c97428')}/>
    <path d="M74 44 C81 56 79 74 58 83 C46 86 35 83 28 75 C44 82 67 77 73 61 C75 55 75 49 74 44Z" fill="#ed933e" opacity=".48"/>
    <ellipse cx="50" cy="67" rx="14" ry="10.5" fill="#fff2e2"/>
    <path d="M43 33 L45 43 M50 32 L50 42 M57 33 L55 43" stroke="#db7f2a" stroke-width="3.2" stroke-linecap="round"/>
    <ellipse cx="36" cy="41" rx="6" ry="3" fill="#fff" opacity=".42" transform="rotate(-24 36 41)"/>
    ${face(50, 55, 0.9, { mouth: false })}
    <path d="M46.5 61.5 Q50 60 53.5 61.5 L50 65.5Z" fill="#ff7aa8"/>
    <path d="M50 65.5 Q47 69.5 43.5 67.5 M50 65.5 Q53 69.5 56.5 67.5" stroke="${INK}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
    <path d="M23 59 L9 56 M23 64 L8 65 M25 69 L12 73 M77 59 L91 56 M77 64 L92 65 M75 69 L88 73" stroke="#c97428" stroke-width="1.8" stroke-linecap="round"/>`,
  dog: () => `
    <ellipse cx="23" cy="52" rx="11" ry="22" fill="#9c6438" ${O('#663b1c')} transform="rotate(14 23 52)"/>
    <ellipse cx="77" cy="52" rx="11" ry="22" fill="#9c6438" ${O('#663b1c')} transform="rotate(-14 77 52)"/>
    <path d="M18 46 Q15 62 21 71" stroke="#663b1c" stroke-width="2" fill="none" stroke-linecap="round" opacity=".35"/>
    <path d="M82 46 Q85 62 79 71" stroke="#663b1c" stroke-width="2" fill="none" stroke-linecap="round" opacity=".35"/>
    <path d="M35 80 Q50 86 65 80 L63 88 Q50 93 37 88Z" fill="#ff5a7a" ${O('#c92d4f')}/>
    <circle cx="50" cy="87" r="4" fill="#ffd23b" stroke="#c98600" stroke-width="1.8"/>
    <ellipse cx="50" cy="54" rx="28" ry="27" fill="#f0cca2" ${O('#ad7c4e')}/>
    <path d="M72 38 A27 26 0 0 1 32 76 A26 25 0 0 0 72 38Z" fill="#d9ab78" opacity=".45"/>
    <ellipse cx="62" cy="45" rx="9.5" ry="8.5" fill="#c98d55" opacity=".82" transform="rotate(12 62 45)"/>
    <ellipse cx="37" cy="36" rx="6.5" ry="3.2" fill="#fff" opacity=".42" transform="rotate(-24 37 36)"/>
    <ellipse cx="50" cy="67" rx="14.5" ry="11" fill="#fff5e8"/>
    ${face(50, 51, 0.88, { mouth: false })}
    <ellipse cx="50" cy="61.5" rx="5.2" ry="3.6" fill="${INK}"/>
    <ellipse cx="48.5" cy="60.4" rx="1.6" ry=".9" fill="#fff" opacity=".65"/>
    <path d="M46.5 70 Q50 80 53.5 70Z" fill="#ff7aa8" stroke="#d9488b" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M50 71 V76" stroke="#d9488b" stroke-width="1" stroke-linecap="round"/>
    <path d="M50 65 L50 69 Q46 73 42.5 70 M50 69 Q54 73 57.5 70" stroke="${INK}" stroke-width="1.7" fill="none" stroke-linecap="round"/>`,
  fish: () => `
    <path d="M70 52 C78 39 87 30 93 33 C96 42 93 48 89 52 C93 56 96 62 93 71 C87 74 78 65 70 52Z" fill="#ff9a2e" ${O('#c95e0a')}/>
    <path d="M76 52 L90 42 M76 52 L90 62" stroke="#c95e0a" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>
    <path d="M39 33 C45 19 59 18 66 35 Q54 31 39 33Z" fill="#ff9a2e" ${O('#c95e0a')}/>
    <path d="M47 71 Q54 81 61 70Z" fill="#ff9a2e" ${O('#c95e0a')}/>
    <ellipse cx="46" cy="52" rx="31" ry="21.5" fill="#4fb3ff" ${O('#2279c9')}/>
    <path d="M73 42 A30 21 0 0 1 26 68 A28 19 0 0 0 73 42Z" fill="#2a8ee0" opacity=".48"/>
    <path d="M54 36 Q61 52 54 68 M63 39 Q68 52 63 65" stroke="#2279c9" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".55"/>
    <path d="M46 53 C53 49 58 53 54 60 C50 62 45 59 46 53Z" fill="#ffad48" stroke="#c95e0a" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="38" cy="38" rx="9" ry="3.6" fill="#fff" opacity=".45" transform="rotate(-14 38 38)"/>
    <circle cx="30" cy="48" r="5" fill="${INK}"/><circle cx="31.6" cy="46.4" r="1.7" fill="#fff"/><circle cx="28.6" cy="49.8" r=".8" fill="#fff" opacity=".7"/>
    <path d="M19 57 Q24 62 30 58" stroke="${INK}" stroke-width="1.9" fill="none" stroke-linecap="round"/>
    <ellipse cx="36" cy="57" rx="3.4" ry="2" fill="#ff7aa8" opacity=".6"/>
    <circle cx="11" cy="36" r="3.6" fill="#e6f5ff" stroke="#5fb8ff" stroke-width="1.8"/><circle cx="17" cy="24" r="2.6" fill="#e6f5ff" stroke="#5fb8ff" stroke-width="1.6"/><circle cx="10" cy="17" r="1.7" fill="#e6f5ff" stroke="#5fb8ff" stroke-width="1.4"/>`,
  bird: () => `
    <path d="M42 84 L40 94 M35 94 L45 94 M58 84 L60 94 M55 94 L65 94" stroke="#e07414" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M44 33 C41 21 49 18 52 27 C55 19 61 23 56 33Z" fill="#ffb81f" ${O('#d48600')}/>
    <path d="M25 58 C10 50 10 68 20 74 C26 75 30 70 30 64Z" fill="#ffc424" ${O('#d48600')}/>
    <path d="M75 58 C90 50 90 68 80 74 C74 75 70 70 70 64Z" fill="#ffc424" ${O('#d48600')}/>
    <circle cx="50" cy="59" r="27.5" fill="#ffd84a" ${O('#d48c00')}/>
    <path d="M72 43 A27 27 0 0 1 32 80 A25 25 0 0 0 72 43Z" fill="#f2b216" opacity=".48"/>
    <ellipse cx="50" cy="70" rx="16.5" ry="13.5" fill="#fff6c7"/>
    <ellipse cx="38" cy="41" rx="6.5" ry="3.2" fill="#fff" opacity=".5" transform="rotate(-28 38 41)"/>
    ${face(50, 54, 0.85, { mouth: false })}
    <path d="M44.5 59.5 Q50 57 55.5 59.5 L50 67Z" fill="#ff8a2e" ${O('#c95b0a')}/>
    <path d="M47 60.5 H53" stroke="#ffd49e" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>`,
  apple: () => `
    <path d="M50 32 Q50 20 55 14" stroke="#7a4826" stroke-width="4.4" fill="none" stroke-linecap="round"/>
    <path d="M53 27 C62 14 75 15 77 25 C69 32 59 32 53 27Z" fill="#62cc5c" stroke="#2b8234" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M56 26 Q66 22 73 24" stroke="#2b8234" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".6"/>
    <path d="M50 33 C38 25 20 31 21 55 C22 77 37 91 50 85 C63 91 78 77 79 55 C80 31 62 25 50 33Z" fill="#ff5252" ${O('#c92626')}/>
    <path d="M72 37 C78 48 77 74 59 84 C55 86 52 85 50 84 C64 81 73 66 72 49 C72 44 72 40 72 37Z" fill="#d92b2b" opacity=".45"/>
    <path d="M43 34 Q50 38 57 34" stroke="#c92626" stroke-width="2" fill="none" stroke-linecap="round" opacity=".5"/>
    <ellipse cx="33" cy="47" rx="5.5" ry="10.5" fill="#fff" opacity=".45" transform="rotate(18 33 47)"/>
    <circle cx="30" cy="61" r="2.2" fill="#fff" opacity=".4"/>
    ${face(50, 59, 0.94)}`,
  banana: () => `
    <path d="M80 20 C88 55 62 84 36 89 C24 91 14 86 15 80 C16 76 23 76 30 74 C49 70 66 51 71 22Z" fill="#ffe454" ${O('#cf9800')}/>
    <path d="M80 23 C86 55 62 82 36 87 C27 89 20 87 17 83 C36 85 68 71 78 36Z" fill="#f2b814" opacity=".55"/>
    <path d="M24 78 C46 74 67 55 74 28" stroke="#fff7bf" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".75"/>
    <path d="M71 22 L73 12 L82 14 L80 20Z" fill="#94682c" ${O('#5e3f16')}/>
    <path d="M16 82 L11 84" stroke="#5e3f16" stroke-width="4.4" stroke-linecap="round"/>
    ${face(55, 62, 0.78)}`,
  sun: () => `
    <circle cx="50" cy="50" r="36" fill="#ffe66d" opacity=".28"/>
    ${Array.from({ length: 12 }, (_, i) => i % 2 === 0
      ? `<path d="M46 16 Q50 3 54 16Z" fill="#ffbe2e" stroke="#e09400" stroke-width="1.6" stroke-linejoin="round" transform="rotate(${i * 30} 50 50)"/>`
      : `<path d="M47 19 Q50 9 53 19Z" fill="#ffd94a" stroke="#e09400" stroke-width="1.4" stroke-linejoin="round" transform="rotate(${i * 30} 50 50)"/>`).join('')}
    <circle cx="50" cy="50" r="28" fill="#ffe359" ${O('#e69b00')}/>
    <path d="M71 33 A27 27 0 0 1 33 71 A25 25 0 0 0 71 33Z" fill="#ffbf1f" opacity=".55"/>
    <ellipse cx="38" cy="35" rx="7.5" ry="4" fill="#fff" opacity=".55" transform="rotate(-32 38 35)"/>
    ${face(50, 50, 1.18)}`,
  moon: () => `
    <path d="M62 12 A38 38 0 1 0 88 67 A30 30 0 1 1 62 12Z" fill="#ffe47a" ${O('#cf9600')}/>
    <path d="M57 16 A35 35 0 0 0 84 68 A32 32 0 0 1 27 72 A37 37 0 0 0 88 67 A30 30 0 0 1 57 16Z" fill="#f2bc22" opacity=".48"/>
    <path d="M35 24 A31 31 0 0 0 21 53" stroke="#fff9d1" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".75"/>
    <circle cx="29" cy="40" r="3.4" fill="#ebc038" opacity=".45"/><circle cx="55" cy="76" r="4" fill="#ebc038" opacity=".45"/>
    <path d="M27 52 Q31 56 35 52 M43 60 Q47 64 51 60" stroke="${INK}" stroke-width="2.1" fill="none" stroke-linecap="round"/>
    <path d="M35 66 Q39 70 43 66" stroke="${INK}" stroke-width="1.9" fill="none" stroke-linecap="round"/>
    <ellipse cx="29" cy="61" rx="3.4" ry="2" fill="#ff7aa8" opacity=".55"/>
    <ellipse cx="48" cy="69" rx="3" ry="1.8" fill="#ff7aa8" opacity=".5"/>
    <path d="M79 18 L81.4 24.6 L88 27 L81.4 29.4 L79 36 L76.6 29.4 L70 27 L76.6 24.6Z" fill="#ffd23b" stroke="#cf9600" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M66 36 L67.2 39.3 L70.5 40.5 L67.2 41.7 L66 45 L64.8 41.7 L61.5 40.5 L64.8 39.3Z" fill="#fff2a6"/>`,
  star: () => `
    <path d="M50 8 C53 8 59 27 62 32 C67 34 89 35 90 38 C91 41 74 54 71 59 C71 65 78 85 75 87 C72 89 55 76 50 74 C45 76 28 89 25 87 C22 85 29 65 29 59 C26 54 9 41 10 38 C11 35 33 34 38 32 C41 27 47 8 50 8Z" fill="#ffd644" stroke="#d98e00" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M50 74 C55 76 72 89 75 87 C78 85 71 65 71 59 C74 54 91 41 90 38 L50 53Z" fill="#f5b300" opacity=".42"/>
    <ellipse cx="43" cy="36" rx="6" ry="3" fill="#fff" opacity=".6" transform="rotate(-32 43 36)"/>
    <circle cx="85" cy="20" r="2.6" fill="#ffe885"/><circle cx="16" cy="24" r="2" fill="#ffe885"/>
    ${face(50, 53, 0.8)}`,
  flower: () => `
    <path d="M50 94 Q48 74 50 54" stroke="#2d8036" stroke-width="7.5" fill="none" stroke-linecap="round"/>
    <path d="M50 94 Q48 74 50 54" stroke="#52ba4e" stroke-width="3.8" fill="none" stroke-linecap="round"/>
    <path d="M49 82 C38 69 27 71 26 79 C32 87 42 87 49 82Z" fill="#62cc5c" stroke="#2b8234" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M50 74 C60 63 70 65 71 72 C65 79 56 79 50 74Z" fill="#62cc5c" stroke="#2b8234" stroke-width="2.4" stroke-linejoin="round"/>
    ${Array.from({ length: 6 }, (_, i) => `<g transform="rotate(${i * 60} 50 37)"><ellipse cx="50" cy="19" rx="11.5" ry="13.5" fill="#ff8cc6" stroke="#d6448a" stroke-width="2.4"/><ellipse cx="47.5" cy="16" rx="4.2" ry="6" fill="#ffc4e2" opacity=".65"/></g>`).join('')}
    <circle cx="50" cy="37" r="13.5" fill="#ffd644" ${O('#d48c00')}/>
    <path d="M60 28 A13 13 0 0 1 40 47 A12 12 0 0 0 60 28Z" fill="#f0ab12" opacity=".45"/>
    ${face(50, 37, 0.66)}`,
  tree: () => `
    <ellipse cx="50" cy="93" rx="22" ry="4.5" fill="#3fa34a" opacity=".25"/>
    <path d="M41 93 Q44 76 44 58 L56 58 Q56 76 59 93Z" fill="#a8703e" ${O('#6e4220')}/>
    <path d="M51 59 L55 59 Q55 76 58 92 L52 92 Q52 76 51 59Z" fill="#875328" opacity=".5"/>
    <path d="M47 68 Q46 76 47 83" stroke="#6e4220" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".5"/>
    <circle cx="31" cy="47" r="18.5" fill="#62cc5c" ${O('#2b8234')}/>
    <circle cx="69" cy="47" r="18.5" fill="#62cc5c" ${O('#2b8234')}/>
    <circle cx="50" cy="30" r="22.5" fill="#62cc5c" ${O('#2b8234')}/>
    <circle cx="50" cy="51" r="19" fill="#62cc5c"/>
    <path d="M21 55 C32 68 68 68 79 55 C68 62 32 62 21 55Z" fill="#389c3d" opacity=".55"/>
    <path d="M35 20 Q44 11 57 13" stroke="#a8f096" stroke-width="4.2" fill="none" stroke-linecap="round" opacity=".82"/>
    <circle cx="24" cy="39" r="3.4" fill="#a8f096" opacity=".7"/>
    <circle cx="29" cy="51" r="4" fill="#ff5252" stroke="#c92626" stroke-width="1.4"/><circle cx="28" cy="49.7" r="1.1" fill="#fff" opacity=".7"/>
    <circle cx="69" cy="41" r="4" fill="#ff5252" stroke="#c92626" stroke-width="1.4"/><circle cx="68" cy="39.7" r="1.1" fill="#fff" opacity=".7"/>
    <circle cx="60" cy="57" r="3.8" fill="#ff5252" stroke="#c92626" stroke-width="1.4"/><circle cx="59" cy="55.8" r="1" fill="#fff" opacity=".7"/>
    ${face(49, 40, 0.78)}`,
  house: () => `
    <circle cx="71" cy="14" r="3.4" fill="#e6f0f8" stroke="#c0d2e3" stroke-width="1.4"/>
    <circle cx="76" cy="9.5" r="4.5" fill="#edf4fa" stroke="#c0d2e3" stroke-width="1.4"/>
    <rect x="63" y="21" width="10" height="18" rx="1.5" fill="#c47c64" ${O('#854a36')}/>
    <rect x="61" y="19" width="14" height="4.5" rx="1.5" fill="#d9947c" ${O('#854a36')}/>
    <rect x="21" y="46" width="58" height="45" rx="3" fill="#ffe7bf" ${O('#c79150')}/>
    <rect x="66" y="48" width="12" height="41" fill="#f0cb98" opacity=".6"/>
    <rect x="18" y="86" width="64" height="6" rx="2.5" fill="#d9d2df" stroke="#9a8fb0" stroke-width="2.2"/>
    <path d="M12 50 L50 17 L88 50Z" fill="#ff6b5e" ${O('#bf342a')}/>
    <path d="M18 48 H82 L78 50 H22Z" fill="#bf342a" opacity=".35"/>
    <path d="M24 44 L48 23" stroke="#ffa8a0" stroke-width="2.8" stroke-linecap="round" opacity=".65"/>
    <path d="M41 90 V70 Q50 61 59 70 V90Z" fill="#b0723e" ${O('#70421e')}/>
    <circle cx="54.5" cy="79" r="1.9" fill="#ffd23b"/>
    <rect x="27" y="55" width="12" height="12" rx="2.5" fill="#8fd4ff" ${O('#2e7fc4')}/>
    <path d="M33 55 V67 M27 61 H39" stroke="#fff" stroke-width="1.6" opacity=".8"/>
    <rect x="61" y="55" width="12" height="12" rx="2.5" fill="#8fd4ff" ${O('#2e7fc4')}/>
    <path d="M67 55 V67 M61 61 H73" stroke="#fff" stroke-width="1.6" opacity=".8"/>
    <path d="M50 40 C46.5 36.5 44.5 34 46 32 C47.5 30.5 49.5 31 50 33 C50.5 31 52.5 30.5 54 32 C55.5 34 53.5 36.5 50 40Z" fill="#fff"/>`,
  heart: () => `
    <path d="M50 88 C19 66 8 47 16 30 C24 14 44 17 50 31 C56 17 76 14 84 30 C92 47 81 66 50 88Z" fill="#ff5a7a" ${O('#c9284c')}/>
    <path d="M82 32 C90 47 79 65 50 86 C65 73 79 56 79 39 C79 36 80 34 82 32Z" fill="#de335a" opacity=".48"/>
    <ellipse cx="30" cy="35" rx="7.5" ry="4.2" fill="#fff" opacity=".52" transform="rotate(-35 30 35)"/>
    <circle cx="24" cy="44" r="2.2" fill="#fff" opacity=".45"/>
    ${face(50, 51, 0.94)}`,
  ball: () => `
    <circle cx="50" cy="52" r="34" fill="#fffdf8"/>
    <path d="M44 44 Q48 28 50 18 A34 34 0 0 1 79.4 35 Q64 38 44 44Z" fill="#ff7eb6"/>
    <path d="M44 44 Q64 56 79.4 69 A34 34 0 0 1 50 86 Q46 66 44 44Z" fill="#4fb3ff"/>
    <path d="M44 44 Q30 56 20.6 69 A34 34 0 0 1 20.6 35 Q32 38 44 44Z" fill="#ffd23b"/>
    <path d="M44 44 Q48 28 50 18 M44 44 Q64 38 79.4 35 M44 44 Q64 56 79.4 69 M44 44 Q46 66 50 86 M44 44 Q30 56 20.6 69 M44 44 Q32 38 20.6 35" stroke="#7e6fa3" stroke-width="1.8" fill="none" opacity=".45"/>
    <circle cx="44" cy="44" r="6.5" fill="#fffdf8" stroke="#7e6fa3" stroke-width="2.2"/>
    <circle cx="44" cy="44" r="2.5" fill="#62cc5c"/>
    <path d="M76 30 A34 34 0 0 1 28 78 A32 32 0 0 0 76 30Z" fill="#3a2a35" opacity=".13"/>
    <circle cx="50" cy="52" r="34" fill="none" ${O('#7e6fa3')}/>
    <ellipse cx="33" cy="31" rx="7.5" ry="3.8" fill="#fff" opacity=".68" transform="rotate(-35 33 31)"/>`,
};

export function thing(id) { return svg((THINGS[id] || THINGS.star)()); }

export function colorBlob(color) {
  const isWhite = color.toLowerCase() === '#ffffff';
  const stroke = isWhite ? '#b8aec9' : 'rgba(0,0,0,.22)';
  return svg(`
    <circle cx="84" cy="20" r="6" fill="${color}" stroke="${stroke}" stroke-width="2.4"/>
    <circle cx="17" cy="82" r="4.5" fill="${color}" stroke="${stroke}" stroke-width="2.2"/>
    <path d="M50 12 C65 10 73 21 82 28 C94 37 89 51 87 61 C85 75 90 86 74 90 C61 93 55 84 43 88 C28 92 13 85 13 70 C13 58 6 48 13 36 C21 24 35 14 50 12Z" fill="${color}" stroke="${stroke}" stroke-width="3" stroke-linejoin="round"/>
    ${isWhite ? '<path d="M84 58 C84 74 87 83 72 87 C60 90 54 82 43 85 C34 88 26 86 21 82 C36 86 58 84 74 75 C81 71 83 64 84 58Z" fill="#e6e0f0" opacity=".65"/>' : '<path d="M84 58 C84 74 87 83 72 87 C60 90 54 82 43 85 C34 88 26 86 21 82 C36 86 58 84 74 75 C81 71 83 64 84 58Z" fill="rgba(0,0,0,.1)"/>'}
    <ellipse cx="34" cy="33" rx="9.5" ry="5" fill="#fff" opacity="${isWhite ? '.9' : '.48'}" transform="rotate(-28 34 33)"/>
    <circle cx="25" cy="44" r="2.6" fill="#fff" opacity="${isWhite ? '.85' : '.4'}"/>`);
}

const NUM_COLORS = ['#ff7eb6', '#9b7bff', '#4fb3ff', '#62cc5c', '#ff9a2e', '#ff5a7a', '#3fb8a8', '#e6a100', '#7b5bd6', '#ff6b5e'];
export function numberCard(n) {
  const idx = ((n - 1) % NUM_COLORS.length + NUM_COLORS.length) % NUM_COLORS.length;
  const c = NUM_COLORS[idx];
  const fs = String(n).length > 1 ? 42 : 52;
  return svg(`
    <circle cx="50" cy="50" r="42" fill="${c}" stroke="rgba(0,0,0,.22)" stroke-width="3.5"/>
    <path d="M78 22 A40 40 0 0 1 22 78 A37 37 0 0 0 78 22Z" fill="rgba(0,0,0,.12)"/>
    <circle cx="50" cy="50" r="35" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="5 4" opacity=".45"/>
    <path d="M22 33 A32 32 0 0 1 56 17" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".38"/>
    <text x="50" y="52" text-anchor="middle" dominant-baseline="central" font-family="Nunito, sans-serif" font-weight="800" font-size="${fs}" fill="#fff" stroke="rgba(58,42,53,.22)" stroke-width="2.5" paint-order="stroke">${n}</text>`);
}

// ---------- Perlen ----------
export function beadBody(b) {
  const { color = '#ff7eb6', shape = 'round', label = null } = b || {};
  const dark = 'rgba(0,0,0,.26)';
  let body, shade = '', shine;
  if (shape === 'heart') {
    body = `<path d="M50 87 C21 67 9 49 17 32 C25 16 44 19 50 33 C56 19 75 16 83 32 C91 49 79 67 50 87Z" fill="${color}" stroke="${dark}" stroke-width="4" stroke-linejoin="round"/>`;
    shade = `<path d="M81 35 C88 49 77 66 50 84 C64 72 78 56 79 41Z" fill="rgba(0,0,0,.14)"/>`;
    shine = `<ellipse cx="32" cy="34" rx="8" ry="4.5" fill="#fff" opacity=".55" transform="rotate(-32 32 34)"/><circle cx="25" cy="44" r="2.5" fill="#fff" opacity=".45"/>`;
  } else if (shape === 'star') {
    body = `<path d="M50 7 C53 7 59 27 62 32 C67 34 89 35 90 38 C91 41 74 55 71 60 C71 66 78 86 75 88 C72 90 55 77 50 75 C45 77 28 90 25 88 C22 86 29 66 29 60 C26 55 9 41 10 38 C11 35 33 34 38 32 C41 27 47 7 50 7Z" fill="${color}" stroke="${dark}" stroke-width="4" stroke-linejoin="round"/>`;
    shade = `<path d="M50 75 C55 77 72 90 75 88 C78 86 71 66 71 60 C74 55 91 41 90 38 L50 53Z" fill="rgba(0,0,0,.13)"/>`;
    shine = `<ellipse cx="42" cy="39" rx="7" ry="4" fill="#fff" opacity=".55" transform="rotate(-30 42 39)"/>`;
  } else if (shape === 'flower') {
    body = `${Array.from({ length: 5 }, (_, i) => `<g transform="rotate(${i * 72} 50 50)"><circle cx="50" cy="25" r="17.5" fill="${color}" stroke="${dark}" stroke-width="3.6"/><ellipse cx="46" cy="19" rx="5" ry="3.5" fill="#fff" opacity=".38" transform="rotate(-20 46 19)"/></g>`).join('')}<circle cx="50" cy="50" r="15" fill="#fff2a6" stroke="${dark}" stroke-width="3"/>`;
    shine = `<ellipse cx="45" cy="45" rx="4.5" ry="2.8" fill="#fff" opacity=".65" transform="rotate(-30 45 45)"/>`;
  } else if (shape === 'cube') {
    body = `<rect x="13" y="13" width="74" height="74" rx="16" fill="${color}" stroke="${dark}" stroke-width="4"/>`;
    shade = `<path d="M75 18 V68 C75 74 71 78 65 78 H20 C24 83 28 85 33 85 H71 C80 85 85 80 85 71 V30 C85 24 81 19 75 18Z" fill="rgba(0,0,0,.15)"/>`;
    shine = `<path d="M24 27 Q24 21 32 21 H58" stroke="#fff" stroke-width="5.5" fill="none" stroke-linecap="round" opacity=".5"/>`;
  } else {
    body = `<circle cx="50" cy="50" r="39" fill="${color}" stroke="${dark}" stroke-width="4"/>`;
    shade = `<path d="M77 24 A37 37 0 0 1 24 77 A34 34 0 0 0 77 24Z" fill="rgba(0,0,0,.15)"/>`;
    shine = `<ellipse cx="35" cy="33" rx="10" ry="6" fill="#fff" opacity=".55" transform="rotate(-32 35 33)"/><circle cx="27" cy="45" r="3" fill="#fff" opacity=".45"/>`;
  }
  const txt = label != null ? `<text x="50" y="52" text-anchor="middle" dominant-baseline="central" font-family="Nunito, sans-serif" font-weight="800" font-size="${String(label).length > 2 ? 28 : 37}" fill="#fff" stroke="rgba(58,42,53,.42)" stroke-width="3.2" paint-order="stroke">${label}</text>` : '';
  return body + shade + shine + txt;
}
export const bead = (b) => svg(beadBody(b));

export const box = () => svg(`
  <path d="M14 45 L86 45 L80 87 C79 92 21 92 20 87Z" fill="#ffb3d6" stroke="#d9488b" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M64 46 L84 46 L79 87 C77 90 64 91 58 91 C64 83 65 65 64 46Z" fill="#eb7cb1" opacity=".5"/>
  <path d="M9 35 Q50 25 91 35 L89 48 Q50 39 11 48Z" fill="#ff8cc6" stroke="#d9488b" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M17 37 Q50 29 83 37" stroke="#ffd4ea" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".75"/>
  <rect x="44" y="30" width="12" height="61" rx="2" fill="#ffd644" stroke="#d48c00" stroke-width="2.4"/>
  <path d="M47.5 34 V87" stroke="#fff4b8" stroke-width="2" opacity=".7"/>
  <path d="M50 26 C38 9 23 14 31 25 C36 30 45 29 50 26 C55 29 64 30 69 25 C77 14 62 9 50 26Z" fill="#ffd644" stroke="#d48c00" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="50" cy="27" r="4.8" fill="#ffeb85" stroke="#d48c00" stroke-width="2.2"/>
  <circle cx="50" cy="52" r="4.8" fill="#ff5a9a" stroke="#d48c00" stroke-width="1.8"/>
  <circle cx="48.5" cy="50.6" r="1.4" fill="#fff" opacity=".8"/>`);

export const micIcon = () => svg(`
  <path d="M28 49 C28 73 72 73 72 49" stroke="#6445cc" stroke-width="9" fill="none" stroke-linecap="round"/>
  <path d="M28 49 C28 73 72 73 72 49" stroke="#a385ff" stroke-width="4.4" fill="none" stroke-linecap="round"/>
  <path d="M50 70 V87" stroke="#6445cc" stroke-width="8" stroke-linecap="round"/>
  <path d="M50 70 V87" stroke="#a385ff" stroke-width="4" stroke-linecap="round"/>
  <rect x="33" y="84" width="34" height="9" rx="4.5" fill="#9b7bff" stroke="#6445cc" stroke-width="3"/>
  <path d="M39 87 H61" stroke="#d5c7ff" stroke-width="2" stroke-linecap="round" opacity=".7"/>
  <rect x="36" y="9" width="28" height="52" rx="14" fill="#ff8cc6" stroke="#d6448a" stroke-width="3.5"/>
  <path d="M53 11 C59 12 62 17 62 24 V47 C62 54 57 59 50 59 C54 54 55 36 53 11Z" fill="#e862a4" opacity=".5"/>
  <rect x="36" y="34" width="28" height="6" fill="#e8e0f5" stroke="#d6448a" stroke-width="2"/>
  <path d="M42 20 H58 M41 27 H59 M42 46 H58" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
  <path d="M41 16 V29" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".55"/>`);

export const yarnIcon = () => svg(`
  <path d="M72 72 C86 78 93 84 85 92 C80 96 72 92 75 88" stroke="#c93b7e" stroke-width="7.5" fill="none" stroke-linecap="round"/>
  <path d="M72 72 C86 78 93 84 85 92 C80 96 72 92 75 88" stroke="#ff8cc6" stroke-width="3.6" fill="none" stroke-linecap="round"/>
  <circle cx="46" cy="52" r="33" fill="#ff8cc6" stroke="#c93b7e" stroke-width="3.8"/>
  <path d="M71 29 A32 32 0 0 1 25 77 A29 29 0 0 0 71 29Z" fill="#e65c9e" opacity=".48"/>
  <path d="M18 39 Q46 27 74 41 M14 54 Q46 41 78 56 M20 69 Q46 57 72 72" stroke="#c93b7e" stroke-width="2.8" fill="none" stroke-linecap="round"/>
  <path d="M35 21 Q25 51 39 83 M53 20 Q67 51 54 83" stroke="#c93b7e" stroke-width="2.8" fill="none" stroke-linecap="round"/>
  <path d="M23 36 Q46 26 69 38 M20 51 Q46 40 72 52" stroke="#ffc9e5" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>
  <ellipse cx="33" cy="33" rx="7" ry="4" fill="#fff" opacity=".42" transform="rotate(-32 33 33)"/>`);

export const climbIcon = () => svg(`
  <path d="M58 8 V0" stroke="#e2453c" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M16 92 L30 8 L82 8 L90 92Z" fill="#c4d5e8" stroke="#6f84a0" stroke-width="3.8" stroke-linejoin="round"/>
  <path d="M58 8 L82 8 L90 92 L52 92Z" fill="#a8bdd6" opacity=".65"/>
  <path d="M58 8 L52 92 M24 44 L86 48" stroke="#859bb5" stroke-width="2" opacity=".55"/>
  <rect x="13" y="85" width="80" height="9" rx="4.5" fill="#4fb3ff" stroke="#2279c9" stroke-width="2.6"/>
  <ellipse cx="43" cy="24" rx="7.5" ry="6" fill="#ff7eb6" stroke="#c93b7e" stroke-width="2.2" transform="rotate(-15 43 24)"/>
  <ellipse cx="66" cy="36" rx="7" ry="6" fill="#ffd644" stroke="#cf8e00" stroke-width="2.2" transform="rotate(14 66 36)"/>
  <ellipse cx="40" cy="54" rx="7.5" ry="6" fill="#62cc5c" stroke="#2b8234" stroke-width="2.2" transform="rotate(10 40 54)"/>
  <ellipse cx="67" cy="68" rx="7.5" ry="6" fill="#9b7bff" stroke="#6445cc" stroke-width="2.2" transform="rotate(-12 67 68)"/>
  <circle cx="43" cy="24" r="1.8" fill="rgba(0,0,0,.22)"/><circle cx="66" cy="36" r="1.8" fill="rgba(0,0,0,.22)"/><circle cx="40" cy="54" r="1.8" fill="rgba(0,0,0,.22)"/><circle cx="67" cy="68" r="1.8" fill="rgba(0,0,0,.22)"/>`);

export const bell = () => svg(`
  <path d="M12 48 Q8 55 12 62 M88 48 Q92 55 88 62" stroke="#ffb82e" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".75"/>
  <circle cx="50" cy="14" r="6" fill="none" stroke="#b57a3a" stroke-width="4.2"/>
  <circle cx="50" cy="83" r="8" fill="#e69400" stroke="#a86700" stroke-width="2.6"/>
  <circle cx="47.5" cy="81" r="2.2" fill="#ffe680" opacity=".7"/>
  <path d="M25 69 C25 27 36 18 50 18 C64 18 75 27 75 69 L84 79 Q50 84 16 79Z" fill="#ffd84a" stroke="#cf8800" stroke-width="3.4" stroke-linejoin="round"/>
  <path d="M62 23 C71 31 73 51 74 69 L82 78 Q66 81 56 81 C65 73 66 47 62 23Z" fill="#f0a810" opacity=".48"/>
  <path d="M23 71 Q50 75 77 71" stroke="#cf8800" stroke-width="2.4" fill="none" opacity=".65"/>
  <path d="M35 33 Q32 48 31 61" stroke="#fff7c7" stroke-width="4.5" fill="none" stroke-linecap="round" opacity=".78"/>
  <circle cx="31" cy="67" r="2.2" fill="#fff7c7" opacity=".7"/>`);

export function hold(color, i) {
  const shapes = [
    ['M19 50 C19 25 40 15 57 21 C79 28 85 52 75 71 C63 89 29 86 19 50Z', 'M73 36 C81 51 76 69 62 79 C48 87 34 83 26 73 C44 82 68 74 73 53Z', '38 35', '52 53'],
    ['M15 41 C23 17 65 13 81 30 C92 44 82 73 60 81 C37 89 9 65 15 41Z', 'M81 37 C88 53 77 73 58 79 C42 84 26 77 20 67 C41 78 72 72 81 49Z', '38 33', '53 52'],
    ['M29 17 C52 9 86 30 82 57 C78 81 43 91 25 74 C9 60 11 25 29 17Z', 'M79 41 C83 61 68 80 47 83 C35 84 26 79 21 71 C43 81 71 72 79 49Z', '42 32', '50 54'],
  ];
  const [d, sh, hi, boltPos] = shapes[i % 3];
  const [hx, hy] = hi.split(' ');
  const [bx, by] = boltPos.split(' ');
  return svg(`
    <path d="${d}" fill="${color}" stroke="rgba(0,0,0,.28)" stroke-width="4" stroke-linejoin="round"/>
    <path d="${sh}" fill="rgba(0,0,0,.15)"/>
    <ellipse cx="${hx}" cy="${hy}" rx="10" ry="5" fill="#fff" opacity=".45" transform="rotate(-24 ${hx} ${hy})"/>
    <circle cx="${bx}" cy="${by}" r="6" fill="rgba(0,0,0,.26)"/>
    <circle cx="${bx}" cy="${by}" r="2.6" fill="rgba(255,255,255,.35)"/>`);
}

// ---------- Uhr ----------
export function clock(h, m) {
  const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
  const nums = Array.from({ length: 12 }, (_, i) => {
    const n = i + 1, a = (n * 30 - 90) * Math.PI / 180;
    return `<text x="${(50 + Math.cos(a) * 32.2).toFixed(1)}" y="${(50 + Math.sin(a) * 32.2).toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-family="Nunito, sans-serif" font-weight="800" font-size="9.5" fill="#4a3552">${n}</text>`;
  }).join('');
  const ticks = Array.from({ length: 60 }, (_, i) => `<path d="M50 8.5 L50 ${i % 5 ? 10.6 : 12.8}" stroke="${i % 5 ? '#d9cfe6' : '#8d6ce6'}" stroke-width="${i % 5 ? 1.1 : 2.2}" stroke-linecap="round" transform="rotate(${i * 6} 50 50)"/>`).join('');
  return svg(`
    <circle cx="50" cy="50" r="47.5" fill="#ff8cc6" stroke="#d6448a" stroke-width="2.8"/>
    <path d="M82 18 A45 45 0 0 1 18 82 A42 42 0 0 0 82 18Z" fill="#e660a3" opacity=".45"/>
    <path d="M21 23 A40 40 0 0 1 62 11" stroke="#ffd4ea" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/>
    <circle cx="50" cy="50" r="42.5" fill="#fffdf8" stroke="#f0c8dd" stroke-width="1.8"/>
    <circle cx="50" cy="50" r="24" fill="#fff6fb" opacity=".7"/>
    ${ticks}${nums}
    <g class="hand-h" transform="rotate(${ha} 50 50)">
      <path d="M47 52 L48.2 28 Q50 25 51.8 28 L53 52Z" fill="#ff4f94" stroke="#c72868" stroke-width="1.4" stroke-linejoin="round"/>
    </g>
    <g class="hand-m" transform="rotate(${ma} 50 50)">
      <path d="M48 52 L48.8 15 Q50 12.5 51.2 15 L52 52Z" fill="#7356e0" stroke="#4e35b3" stroke-width="1.2" stroke-linejoin="round"/>
    </g>
    <circle cx="50" cy="50" r="4.6" fill="#ffd644" stroke="#4a3552" stroke-width="2"/>`);
}

// ---------- Geld ----------
export function money(c) {
  if (c >= 500) {
    const pal = c === 500
      ? ['#9cbab0', '#678c80', '#c4dbd3', '#7ea397']
      : c === 1000
        ? ['#ee9486', '#c25e4f', '#f8bfb5', '#dc7767']
        : c === 2000
          ? ['#7cb0ec', '#467ac0', '#b4d3f7', '#5c94db']
          : ['#f0a668', '#c47635', '#f8cba0', '#de8d46'];
    const [base, dark, light, accent] = pal;
    const val = c / 100;
    return svg(`
      <rect x="2" y="20" width="96" height="60" rx="6.5" fill="${base}" stroke="${dark}" stroke-width="3"/>
      <rect x="7" y="25" width="86" height="50" rx="3.5" fill="${light}" opacity=".35"/>
      <rect x="4" y="22" width="11" height="56" rx="3" fill="#4676c4" opacity=".82"/>
      <circle cx="9.5" cy="30" r="1.4" fill="#ffd644"/><circle cx="7.2" cy="34" r="1.1" fill="#ffd644"/><circle cx="11.8" cy="34" r="1.1" fill="#ffd644"/>
      <rect x="65" y="23" width="11" height="54" fill="#fff" opacity=".24"/>
      <path d="M68 68 V49 A9 9 0 0 1 86 49 V68Z" fill="none" stroke="${dark}" stroke-width="2.2" opacity=".45"/>
      <rect x="7" y="25" width="86" height="50" rx="3.5" fill="none" stroke="#fff" stroke-width="1.8" opacity=".65"/>
      <rect x="20" y="65" width="38" height="4" rx="2" fill="${accent}" opacity=".6"/>
      <text x="86" y="34" text-anchor="end" font-family="Nunito, sans-serif" font-weight="800" font-size="11" fill="${dark}">${val}</text>
      <text x="43" y="51" text-anchor="middle" dominant-baseline="central" font-family="Nunito, sans-serif" font-weight="800" font-size="${val >= 10 ? 22 : 26}" fill="#fff" stroke="${dark}" stroke-width="2.6" paint-order="stroke">${val} €</text>`);
  }
  const euro = c >= 100;
  const r = { 10: 30, 20: 34, 50: 38, 100: 37, 200: 41 }[c] || 32;
  // Echte Euro-Münzen: 1 € = goldener Rand + silberner Kern, 2 € = silberner Rand + goldener Kern, Cent = Nordisches Gold
  const outer = euro ? (c === 200 ? '#d8dde8' : '#efc24a') : '#f2c956';
  const outerO = euro ? (c === 200 ? '#848ea6' : '#b58016') : '#b58016';
  const inner = euro ? (c === 200 ? '#f0c654' : '#e0e5ef') : '#f7d874';
  const innerO = euro ? (c === 200 ? '#bf8e1e' : '#9aa3b8') : '#d9a42a';
  const txtCol = c === 100 ? '#3f354a' : '#543c14';
  const label = euro ? `${c / 100} €` : `${c}`;
  const notches = c === 20
    ? Array.from({ length: 7 }, (_, i) => `<circle cx="50" cy="${(50 - r + 1).toFixed(1)}" r="2" fill="${outerO}" opacity=".45" transform="rotate(${(i * 360 / 7).toFixed(1)} 50 50)"/>`).join('')
    : '';
  return svg(`
    <circle cx="50" cy="50" r="${r}" fill="${outer}" stroke="${outerO}" stroke-width="3.2"/>
    ${notches}
    <circle cx="50" cy="50" r="${(r * 0.72).toFixed(1)}" fill="${inner}" stroke="${innerO}" stroke-width="1.8"/>
    <path d="M${(50 - r * 0.58).toFixed(1)} ${(50 - r * 0.45).toFixed(1)} A${(r * 0.76).toFixed(1)} ${(r * 0.76).toFixed(1)} 0 0 1 ${(50 + r * 0.35).toFixed(1)} ${(50 - r * 0.66).toFixed(1)}" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".55"/>
    <text x="50" y="${euro ? 51 : 46}" text-anchor="middle" dominant-baseline="central" font-family="Nunito, sans-serif" font-weight="800" font-size="${euro ? 21 : (c === 10 ? 21 : 24)}" fill="${txtCol}">${label}</text>
    ${euro ? '' : `<text x="50" y="${c === 10 ? 63 : 65}" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="${c === 10 ? 9.5 : 10.5}" fill="${txtCol}">CENT</text>`}`);
}

export const balletIcon = () => svg(`
  <path d="M40 24 L37 14 M60 24 L63 14" stroke="#d6448a" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M39 24 Q44 29 50 25 Q56 29 61 24 L59 54 L41 54Z" fill="#ff8cc6" stroke="#d6448a" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M44 30 V48" stroke="#ffd4eb" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>
  <path d="M21 66 C30 50 70 50 79 66 C74 75 65 73 60 70 C55 76 45 76 40 70 C35 73 26 75 21 66Z" fill="#ffc2dc" stroke="#e0589c" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M27 62 Q50 54 73 62" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".75"/>
  <path d="M42 54 H58" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  <circle cx="50" cy="54" r="3" fill="#ff5a9a"/>
  <path d="M40 74 L35 84 M44 74 L42 84 M60 74 L65 84 M56 74 L58 84" stroke="#ff7eb6" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M22 88 C28 79 39 79 44 85 C39 94 27 94 22 88Z" fill="#ff8cc6" stroke="#d6448a" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M78 88 C72 79 61 79 56 85 C61 94 73 94 78 88Z" fill="#ff8cc6" stroke="#d6448a" stroke-width="2.6" stroke-linejoin="round"/>`);

export const bubbleIcon = () => svg(`
  <path d="M13 24 C13 13 21 10 30 10 H70 C79 10 87 13 87 24 V56 C87 67 79 70 70 70 H45 L25 87 L30 70 H28 C19 70 13 66 13 56Z" fill="#e5dcff" transform="translate(2 3)"/>
  <path d="M13 24 C13 13 21 10 30 10 H70 C79 10 87 13 87 24 V56 C87 67 79 70 70 70 H45 L25 87 L30 70 H28 C19 70 13 66 13 56Z" fill="#fffdf8" stroke="#8565e0" stroke-width="3.8" stroke-linejoin="round"/>
  <path d="M23 18 H46" stroke="#e5dcff" stroke-width="3" stroke-linecap="round" opacity=".85"/>
  <path d="M84 14 L85.5 18.5 L90 20 L85.5 21.5 L84 26 L82.5 21.5 L78 20 L82.5 18.5Z" fill="#ffd644"/>
  <text x="50" y="42" text-anchor="middle" dominant-baseline="central" font-family="Nunito, sans-serif" font-weight="800" font-size="25" fill="#7c5ce0">Olá!</text>`);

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
  <path d="M44 79 L43 87 M57 79 L58 87" stroke="#f08c1e" stroke-width="2.8" stroke-linecap="round"/>
  <path d="M37 89 Q43 86 49 89 Q43 91 37 89Z M52 89 Q58 86 64 89 Q58 91 52 89Z" fill="#ffaa2b" stroke="#d97c0c" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M27 65 L12 60 L15 70 L29 73Z" fill="#dce4f0" stroke="#9eaac0" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M26 66 C26 53 40 49 52 50 C52 38 58 32 66 33 C74 34 79 41 78 49 C77 56 75 62 72 69 C68 80 51 84 37 80 C29 78 26 72 26 66Z" fill="#fff" stroke="#b3bfd4" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M70 63 C69 76 53 82 37 78 C33 77 30 75 29 72 C43 77 60 76 70 63Z" fill="#e4ecf7"/>
  <path d="M62 33 Q65 28 68 32 Q71 29 71 34" fill="#fff" stroke="#b3bfd4" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M56 59 C42 54 27 56 17 65 C28 69 44 72 57 67 C61 65 60 61 56 59Z" fill="#9fb2cc" stroke="#6f829e" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M28 63 L17 65 C22 67 28 69 34 69Z" fill="#5e708a"/>
  <path d="M36 62 Q43 64 50 62" stroke="#c8d6e8" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <path d="M77 45 L91 49 Q85 54 76 52Z" fill="#ffc233" stroke="#d98a00" stroke-width="1.9" stroke-linejoin="round"/>
  <circle cx="84.5" cy="50.5" r="1.7" fill="#ff5447"/>
  <g class="eyes"><ellipse cx="69" cy="44" rx="2.7" ry="3.2" fill="${INK}"/><circle cx="68.2" cy="42.8" r="1.05" fill="#fff"/><circle cx="69.8" cy="45.2" r=".5" fill="#fff" opacity=".75"/></g>
  <ellipse cx="65" cy="50" rx="3.2" ry="1.9" fill="#ff7aa8" opacity=".5"/>`;

// Weitere handgezeichnete Begleiter
const chick = () => `
  <path d="M42 82 L41 92 M37 92 L41 90 L45 92 M58 82 L59 92 M55 92 L59 90 L63 92" stroke="#f08c1e" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M25 60 C13 55 12 69 21 73 C24 74 28 71 29 66Z" fill="#ffd23b" stroke="#d99400" stroke-width="2.3" stroke-linejoin="round"/>
  <path d="M75 60 C87 55 88 69 79 73 C76 74 72 71 71 66Z" fill="#ffc422" stroke="#d99400" stroke-width="2.3" stroke-linejoin="round"/>
  <path d="M46 34 Q43 24 50 26 Q53 20 55 29 Q59 25 57 34" fill="#ffe14d" stroke="#d99400" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M50 33 C65 33 75 45 75 60 C75 76 64 85 50 85 C36 85 25 76 25 60 C25 45 35 33 50 33Z" fill="#ffe24d" stroke="#d99400" stroke-width="2.5"/>
  <path d="M72 58 C73 72 64 83 50 83.5 C40 83.5 33 80 30 76 C41 81 58 80 67 70 C71 66 72 62 72 58Z" fill="#ffc422" opacity=".7"/>
  <ellipse cx="50" cy="73" rx="13" ry="8" fill="#fff5b8" opacity=".7"/>
  <ellipse cx="38" cy="45" rx="4.8" ry="2.6" fill="#fff" opacity=".55" transform="rotate(-30 38 45)"/>
  ${face(50, 54, 0.85, { mouth: false })}
  <path d="M45 60 Q50 57.5 55 60 L50 66Z" fill="#ff942e" stroke="#d96a00" stroke-width="1.7" stroke-linejoin="round"/>`;

const dolphin = () => `
  <circle cx="19" cy="28" r="3" fill="#bfe8ff" stroke="#5aa9e6" stroke-width="1.5"/>
  <circle cx="26" cy="20" r="2" fill="#bfe8ff" stroke="#5aa9e6" stroke-width="1.3"/>
  <circle cx="81" cy="30" r="2.4" fill="#bfe8ff" stroke="#5aa9e6" stroke-width="1.4"/>
  <path d="M46 34 C48 21 57 18 61 23 C58 28 57 33 59 38Z" fill="#46aef7" stroke="#2478c4" stroke-width="2.3" stroke-linejoin="round"/>
  <path d="M22 72 C13 69 9 60 15 57 C19 60 22 65 25 68 C19 74 14 82 20 85 C25 84 29 79 31 74Z" fill="#46aef7" stroke="#2478c4" stroke-width="2.3" stroke-linejoin="round"/>
  <path d="M23 69 C28 45 45 31 65 36 C77 39 84 48 84 56 C89 57 93 60 91 64 C88 67 80 66 76 66 C66 75 45 79 25 74Z" fill="#5cc2ff"/>
  <path d="M32 72 C46 76 64 73 75 64 C72 61 63 60 54 63 C44 66 36 69 32 72Z" fill="#eef8ff"/>
  <path d="M23 69 C28 45 45 31 65 36 C77 39 84 48 84 56 C89 57 93 60 91 64 C88 67 80 66 76 66 C66 75 45 79 25 74Z" fill="none" stroke="#2478c4" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M40 44 C48 37 60 36 68 39" stroke="#a8e0ff" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".8"/>
  <path d="M55 62 C51 71 54 80 61 79 C64 74 63 67 62 62Z" fill="#46aef7" stroke="#2478c4" stroke-width="2.2" stroke-linejoin="round"/>
  <g class="eyes"><ellipse cx="72" cy="51" rx="2.8" ry="3.4" fill="${INK}"/><circle cx="71.2" cy="49.7" r="1.1" fill="#fff"/><circle cx="72.8" cy="52.2" r=".5" fill="#fff" opacity=".75"/></g>
  <ellipse cx="68" cy="57.5" rx="3.3" ry="2" fill="#ff7aa8" opacity=".52"/>
  <path d="M77 61 Q82 64 87 61" stroke="${INK}" stroke-width="1.7" fill="none" stroke-linecap="round"/>`;

const seal = () => `
  <path d="M73 72 C83 66 91 58 93 64 C92 71 86 76 81 77 C87 79 92 84 87 88 C80 88 74 83 70 79Z" fill="#b7c8db" stroke="#7c92ab" stroke-width="2.3" stroke-linejoin="round"/>
  <path d="M25 65 C25 41 37 26 51 26 C64 26 73 39 74 58 C77 68 79 82 71 88 C61 93 34 93 26 85 C21 80 23 71 25 65Z" fill="#d8e5f2" stroke="#7c92ab" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M71 58 C75 70 76 82 69 87 C60 91 42 91 31 87 C45 89 62 86 68 75 C70 70 71 64 71 58Z" fill="#b7c8db" opacity=".75"/>
  <ellipse cx="47" cy="74" rx="15" ry="13" fill="#f5faff"/>
  <ellipse cx="38" cy="37" rx="5" ry="2.8" fill="#fff" opacity=".6" transform="rotate(-32 38 37)"/>
  <circle cx="65" cy="64" r="2.2" fill="#9fb4cc" opacity=".7"/><circle cx="68" cy="71" r="1.6" fill="#9fb4cc" opacity=".7"/>
  <path d="M29 74 C18 76 15 84 22 87 C28 87 33 83 35 79Z" fill="#c5d6e8" stroke="#7c92ab" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M60 77 C69 79 72 86 65 89 C59 89 55 85 55 80Z" fill="#c5d6e8" stroke="#7c92ab" stroke-width="2.2" stroke-linejoin="round"/>
  ${face(49, 46, 0.85, { mouth: false })}
  <ellipse cx="45" cy="54.5" rx="4.5" ry="3.2" fill="#fff"/><ellipse cx="53" cy="54.5" rx="4.5" ry="3.2" fill="#fff"/>
  <path d="M49 53.5 Q46.5 57.5 43.5 55.5 M49 53.5 Q51.5 57.5 54.5 55.5" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <ellipse cx="49" cy="51.5" rx="3.4" ry="2.4" fill="${INK}"/><circle cx="48" cy="50.7" r=".95" fill="#fff"/>
  <path d="M37 53 L29 51 M37 56 L30 57 M61 53 L69 51 M61 56 L68 57" stroke="#7c92ab" stroke-width="1.4" stroke-linecap="round"/>`;

const panda = () => `
  <circle cx="30" cy="28" r="9.5" fill="#3e3140" stroke="#241b26" stroke-width="2.4"/><circle cx="30" cy="28" r="4.2" fill="#59495c"/>
  <circle cx="70" cy="28" r="9.5" fill="#3e3140" stroke="#241b26" stroke-width="2.4"/><circle cx="70" cy="28" r="4.2" fill="#59495c"/>
  <ellipse cx="50" cy="74" rx="22" ry="17" fill="#fff" stroke="#bfb6c7" stroke-width="2.5"/>
  <path d="M68 68 C71 76 64 88 50 89.5 C42 90 36 88 34 86 C48 88 62 83 67 72Z" fill="#ece6f2" opacity=".75"/>
  <ellipse cx="36" cy="87" rx="9" ry="6.5" fill="#3e3140" stroke="#241b26" stroke-width="2.2"/><ellipse cx="36" cy="87.5" rx="4.2" ry="3" fill="#ffa3c4"/>
  <ellipse cx="64" cy="87" rx="9" ry="6.5" fill="#3e3140" stroke="#241b26" stroke-width="2.2"/><ellipse cx="64" cy="87.5" rx="4.2" ry="3" fill="#ffa3c4"/>
  <path d="M74 84 L81 54" stroke="#2f8f3a" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M80 62 C87 56 93 59 89 65 C86 67 82 65 80 62Z M78 70 C72 64 68 67 71 72 C74 74 77 72 78 70Z" ${LEAF}/>
  <ellipse cx="33" cy="70" rx="8" ry="5.2" fill="#3e3140" stroke="#241b26" stroke-width="2.2" transform="rotate(28 33 70)"/>
  <ellipse cx="68" cy="69" rx="8" ry="5.2" fill="#3e3140" stroke="#241b26" stroke-width="2.2" transform="rotate(-22 68 69)"/>
  <ellipse cx="50" cy="48" rx="23" ry="20" fill="#fff" stroke="#bfb6c7" stroke-width="2.5"/>
  <path d="M69 44 C72 54 64 66 50 66.5 C42 66.5 36 64 34 62 C47 65 62 61 68 49Z" fill="#ece6f2" opacity=".75"/>
  <ellipse cx="39.5" cy="48" rx="6.2" ry="5.2" fill="#3e3140" transform="rotate(-18 39.5 48)"/>
  <ellipse cx="60.5" cy="48" rx="6.2" ry="5.2" fill="#3e3140" transform="rotate(18 60.5 48)"/>
  <g class="eyes">
    <circle cx="40.5" cy="47.5" r="2.8" fill="#1d1520"/><circle cx="39.6" cy="46.3" r="1.3" fill="#fff"/><circle cx="41.5" cy="48.6" r=".6" fill="#fff" opacity=".82"/>
    <circle cx="59.5" cy="47.5" r="2.8" fill="#1d1520"/><circle cx="58.6" cy="46.3" r="1.3" fill="#fff"/><circle cx="60.5" cy="48.6" r=".6" fill="#fff" opacity=".82"/>
  </g>
  <ellipse cx="34" cy="54.5" rx="3.4" ry="2" fill="#ff7aa8" opacity=".55"/>
  <ellipse cx="66" cy="54.5" rx="3.4" ry="2" fill="#ff7aa8" opacity=".55"/>
  <ellipse cx="50" cy="54" rx="3.2" ry="2.2" fill="${INK}"/>
  <path d="M50 56.2 Q47.5 59.8 45 57.8 M50 56.2 Q52.5 59.8 55 57.8" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;

const unicorn = () => `
  <path d="M66 72 C78 65 89 72 85 83 C81 91 71 89 67 82Z" fill="#ff7eb6" stroke="#d94f8f" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M70 76 C78 73 84 77 81 83 C78 87 72 86 70 81Z" fill="#ffd23b"/>
  <path d="M72 79 C76 78 80 80 78 84" stroke="#4fb3ff" stroke-width="2.8" fill="none" stroke-linecap="round"/>
  ${[31.5, 41, 52, 61.5].map((x) => `<rect x="${x}" y="79" width="7" height="14" rx="3" fill="#fffdff" stroke="#c7b5d9" stroke-width="2"/><rect x="${x}" y="88.5" width="7" height="4.8" rx="2" fill="#ff9cc8" stroke="#d95f98" stroke-width="1.6"/>`).join('')}
  <ellipse cx="50" cy="74" rx="21" ry="13.5" fill="#fffdff" stroke="#c7b5d9" stroke-width="2.5"/>
  <path d="M67 68 C70 75 63 85 50 86 C42 86.5 36 85 34 83 C48 84.5 61 81 66 71Z" fill="#eee4f7" opacity=".8"/>
  <path d="M35 35 L30 18 L43 29Z" fill="#fffdff" stroke="#c7b5d9" stroke-width="2.2" stroke-linejoin="round"/><path d="M35 33 L32.5 23 L40 29Z" fill="#ffc2dc"/>
  <path d="M65 35 L70 18 L57 29Z" fill="#fffdff" stroke="#c7b5d9" stroke-width="2.2" stroke-linejoin="round"/><path d="M65 33 L67.5 23 L60 29Z" fill="#ffc2dc"/>
  <path d="M67 42 C77 45 80 57 73 65 C68 62 67 52 67 42Z" fill="#9b7bff" stroke="#7356e0" stroke-width="2" stroke-linejoin="round"/>
  <ellipse cx="50" cy="48" rx="20" ry="18" fill="#fffdff" stroke="#c7b5d9" stroke-width="2.5"/>
  <path d="M36 33 C42 25 56 24 64 33 C59 37 53 33 48 37 C43 39 38 38 36 33Z" fill="#ff7eb6" stroke="#d94f8f" stroke-width="2" stroke-linejoin="round"/>
  <path d="M51 31 C57 28 65 31 68 39 C63 40 57 37 51 31Z" fill="#4fb3ff" stroke="#2a86d6" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M45 29 L50 8 L55 29Z" fill="#ffd84a" stroke="#d99400" stroke-width="2" stroke-linejoin="round"/>
  <path d="M46.8 24 L53.2 21.5 M47.8 18 L52.2 16" stroke="#e09a00" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M24 22 L25 25 L28 26 L25 27 L24 30 L23 27 L20 26 L23 25Z M79 18 L80 20.5 L82.5 21.5 L80 22.5 L79 25 L78 22.5 L75.5 21.5 L78 20.5Z" fill="#ffd23b"/>
  ${face(50, 49, 0.8)}`;

const dragon = () => `
  <path d="M29 60 C12 45 8 58 16 68 C19 72 26 71 31 68Z" fill="#a98bff" stroke="#7356e0" stroke-width="2.3" stroke-linejoin="round"/>
  <path d="M26 61 C18 54 15 60 19 66 C22 68 25 67 28 65Z" fill="#ff9cc8"/>
  <path d="M71 60 C88 45 92 58 84 68 C81 72 74 71 69 68Z" fill="#a98bff" stroke="#7356e0" stroke-width="2.3" stroke-linejoin="round"/>
  <path d="M74 61 C82 54 85 60 81 66 C78 68 75 67 72 65Z" fill="#ff9cc8"/>
  <path d="M68 80 C79 84 87 82 88 76" stroke="#2a8f58" stroke-width="7.2" fill="none" stroke-linecap="round"/>
  <path d="M68 80 C79 84 87 82 88 76" stroke="#5cd18a" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  <path d="M89 71 L94 76 L88 80 L84 75Z" fill="#ff9a2e" stroke="#d96f12" stroke-width="1.8" stroke-linejoin="round"/>
  <ellipse cx="50" cy="73" rx="20" ry="17" fill="#5cd18a" stroke="#2a8f58" stroke-width="2.5"/>
  <ellipse cx="50" cy="76" rx="12.5" ry="12" fill="#ffe47a" stroke="#e0a820" stroke-width="1.6"/>
  <path d="M40 73 Q50 76 60 73 M41 80 Q50 83 59 80" stroke="#e0a820" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  <ellipse cx="37" cy="89" rx="7.5" ry="4.5" fill="#46ba74" stroke="#2a8f58" stroke-width="2.2"/>
  <ellipse cx="63" cy="89" rx="7.5" ry="4.5" fill="#46ba74" stroke="#2a8f58" stroke-width="2.2"/>
  <path d="M38 30 L34 19 L43 26Z M62 30 L66 19 L57 26Z" fill="#ffd23b" stroke="#d99400" stroke-width="2" stroke-linejoin="round"/>
  <path d="M47 26 L50 18 L53 26Z" fill="#ff9a2e" stroke="#d96f12" stroke-width="1.8" stroke-linejoin="round"/>
  <ellipse cx="50" cy="46" rx="21" ry="18" fill="#5cd18a" stroke="#2a8f58" stroke-width="2.5"/>
  <path d="M67 42 C70 52 62 62 50 62.5 C42 62.5 36 60 35 58 C48 61 61 57 66 47Z" fill="#3eb570" opacity=".65"/>
  <ellipse cx="38" cy="36" rx="4.5" ry="2.5" fill="#a8f5c4" opacity=".65" transform="rotate(-28 38 36)"/>
  ${face(50, 46, 0.82)}
  <circle cx="48.2" cy="47.2" r=".9" fill="#2a8f58"/><circle cx="51.8" cy="47.2" r=".9" fill="#2a8f58"/>`;

const fox = () => `
  <path d="M64 78 C79 82 91 71 89 56 C87 46 77 45 72 52 C68 58 66 68 62 74Z" fill="#ff8c2e" stroke="#c75710" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M89 56 C87 46 77 45 72 52 C74 56 77 54 79 58 C82 55 86 58 89 56Z" fill="#fff6eb" stroke="#c75710" stroke-width="2" stroke-linejoin="round"/>
  <path d="M31 40 L25 14 L46 29Z" fill="#ff8c2e" stroke="#c75710" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M27 24 L25 14 L34 21Z" fill="#5e3824"/>
  <path d="M32 36 L29 22 L41 31Z" fill="#ffe2cc"/>
  <path d="M69 40 L75 14 L54 29Z" fill="#ff8c2e" stroke="#c75710" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M73 24 L75 14 L66 21Z" fill="#5e3824"/>
  <path d="M68 36 L71 22 L59 31Z" fill="#ffe2cc"/>
  <ellipse cx="50" cy="76" rx="19" ry="15" fill="#ff8c2e" stroke="#c75710" stroke-width="2.5"/>
  <path d="M40 66 Q50 63 60 66 Q58 83 50 86 Q42 83 40 66Z" fill="#fff6eb"/>
  <ellipse cx="38" cy="89.5" rx="6.5" ry="4" fill="#5e3824" stroke="#3d2214" stroke-width="2"/>
  <ellipse cx="62" cy="89.5" rx="6.5" ry="4" fill="#5e3824" stroke="#3d2214" stroke-width="2"/>
  <path d="M50 30 C64 30 74 40 73 53 C72 64 60 70 50 70 C40 70 28 64 27 53 C26 40 36 30 50 30Z" fill="#ff8c2e"/>
  <path d="M28 54 C33 50 40 53 45 58 C47 61 53 61 55 58 C60 53 67 50 72 54 C70 64 59 69.5 50 69.5 C41 69.5 30 64 28 54Z" fill="#fff6eb"/>
  <path d="M50 30 C64 30 74 40 73 53 C72 64 60 70 50 70 C40 70 28 64 27 53 C26 40 36 30 50 30Z" fill="none" stroke="#c75710" stroke-width="2.5" stroke-linejoin="round"/>
  <ellipse cx="39" cy="38" rx="4.6" ry="2.4" fill="#ffc47d" opacity=".65" transform="rotate(-28 39 38)"/>
  ${face(50, 50, 0.8, { mouth: false })}
  <ellipse cx="50" cy="57.5" rx="3.4" ry="2.4" fill="${INK}"/><circle cx="49" cy="56.7" r=".9" fill="#fff"/>
  <path d="M50 59.8 Q47.5 63 45 61.2 M50 59.8 Q52.5 63 55 61.2" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;

// 🐾 Begleiter an Emmis Seite
const PET_ART = {
  kitten: () => thing('cat'), puppy: () => thing('dog'), bunny: () => animal('bunny'), chick: () => svg(chick(), { par: 'xMidYMax meet' }),
  hedgehog: () => animal('hedgehog'), bird: () => thing('bird'),
  gull: () => svg(gull()), dolphin: () => svg(dolphin()), seal: () => svg(seal()),
  panda: () => svg(panda()), unicorn: () => svg(unicorn()), dragon: () => svg(dragon()), fox: () => svg(fox()),
};
export function pet(id) { return PET_ART[id] ? PET_ART[id]() : ''; }
