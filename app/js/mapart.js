// 🗺️ Kleine Details für die Weltkarte: Bucht, Windmühle, Büsche, Steine, Boote, Möwen, Schmetterlinge …
import { svg, face, shipInner } from './art.js';

const INK = '#3a2a35';
const O = (c, w = 2.2) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

// Bucht unten in der Mitte (wird gestreckt, daher nur weiche Formen)
export function bayLayer(portrait) {
  const id = portrait ? 'seap' : 'seal';
  const sid = portrait ? 'sandp' : 'sandl';
  return svg(`<defs>
      <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#9fe4ff"/>
        <stop offset=".45" stop-color="#5ec0f4"/>
        <stop offset="1" stop-color="#358fd6"/>
      </linearGradient>
      <linearGradient id="${sid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#faecc4"/>
        <stop offset="1" stop-color="#ecd29a"/>
      </linearGradient>
    </defs>
    ${portrait
    ? `<path d="M18.5 100 C20.5 88.2 33 81.2 50 81.2 C67 81.2 79.5 88.2 81.5 100Z" fill="#78bf57" opacity=".45"/>
       <path d="M20 100 C22 89 34 82 50 82 C66 82 78 89 80 100Z" fill="url(#${sid})"/>
       <path d="M22.8 100 C24.8 90.4 35.4 84.4 50 84.4 C64.6 84.4 75.2 90.4 77.2 100Z" fill="#e2c284" opacity=".6"/>
       <path d="M24 100 C26 91 36 85.5 50 85.5 C64 85.5 74 91 76 100Z" fill="url(#${id})"/>
       <path d="M26 100 C28 92.6 37.5 87.6 50 87.6 C62.5 87.6 72 92.6 74 100Z" fill="#4fb3ff" opacity=".28"/>
       <path d="M24 100 C26 91 36 85.5 50 85.5 C64 85.5 74 91 76 100" fill="none" stroke="#fff" stroke-width=".75" opacity=".82"/>
       <path d="M35 91.2 Q41 90.2 46 91.2 M56 93.4 Q61 92.4 66 93.4 M43 96.4 Q50 95.3 57 96.4" fill="none" stroke="#fff" stroke-width=".5" stroke-linecap="round" opacity=".55"/>`
    : `<path d="M28 100 C29 84.2 39.2 75 50 75 C60.8 75 71 84.2 72 100Z" fill="#78bf57" opacity=".45"/>
       <path d="M29 100 C30 85 40 76 50 76 C60 76 70 85 71 100Z" fill="url(#${sid})"/>
       <path d="M31.5 100 C32.5 87 41.2 78.4 50 78.4 C58.8 78.4 67.5 87 68.5 100Z" fill="#e2c284" opacity=".6"/>
       <path d="M32.5 100 C33.5 88 42 79.5 50 79.5 C58 79.5 66.5 88 67.5 100Z" fill="url(#${id})"/>
       <path d="M34.5 100 C35.5 90 43 82.5 50 82.5 C57 82.5 64.5 90 65.5 100Z" fill="#4fb3ff" opacity=".26"/>
       <path d="M32.5 100 C33.5 88 42 79.5 50 79.5 C58 79.5 66.5 88 67.5 100" fill="none" stroke="#fff" stroke-width=".6" opacity=".82"/>
       <path d="M40 87 Q44 85.8 48 87 M53 90.5 Q57.5 89.2 61.5 90.5 M44.5 95.2 Q50 93.8 55.5 95.2" fill="none" stroke="#fff" stroke-width=".45" stroke-linecap="round" opacity=".55"/>`}`,
  { par: 'none' });
}

// Einzelne Details (jeweils eigenes SVG, damit nichts verzerrt wird)
const ART = {
  windmill: () => `
    <ellipse cx="50" cy="96" rx="18" ry="4" fill="rgba(45,85,35,.18)"/>
    <path d="M37 96 L42 46 L58 46 L63 96Z" fill="#fff7ea" ${O('#cfa97a')}/>
    <path d="M52 46 L58 46 L63 96 L55 96Z" fill="#f1dfbe"/>
    <path d="M42.5 56 L40.5 86" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>
    <path d="M36 96 H64" stroke="#cfa97a" stroke-width="3" stroke-linecap="round"/>
    <path d="M39 74 H61" stroke="#e2c396" stroke-width="1.6"/>
    <path d="M44 96 V83 A6 6 0 0 1 56 83 V96Z" fill="#b8763e" ${O('#7d4a22', 2)}/>
    <path d="M48 80 V95 M52 80 V95" stroke="#965c2c" stroke-width="1.1"/>
    <circle cx="53.5" cy="89" r="1.2" fill="#ffd23b"/>
    <circle cx="50" cy="61" r="5" fill="#7cc8ff" ${O('#3b86cc', 1.8)}/>
    <path d="M48 59 A3 3 0 0 1 51 57.5" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".85"/>
    <path d="M50 56 V66 M45 61 H55" stroke="#fff7ea" stroke-width="1.1"/>
    <path d="M36 48 Q50 28 64 48Z" fill="#ff7366" ${O('#c74238')}/>
    <path d="M50 37 Q57 40 62 47 L52 47Z" fill="#ea594e"/>
    <path d="M42 44 Q46 38 50 37" stroke="#ffb3aa" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>
    <circle cx="50" cy="35" r="2.2" fill="#ffd23b" ${O('#d99400', 1.4)}/>
    <g class="mill-blades" style="transform-origin:50px 40px">${[0, 90, 180, 270].map((a) => `<g transform="rotate(${a} 50 40)">
      <path d="M50 40 L50 6" stroke="#8a5628" stroke-width="2.6" stroke-linecap="round"/>
      <rect x="51" y="8" width="10.5" height="25" rx="2.2" fill="#fffdf8" ${O('#c5b8d1', 1.6)}/>
      <rect x="58" y="9" width="2.8" height="23" rx="1" fill="#ede5f4"/>
      <path d="M51.5 16 H61 M51.5 24 H61 M56 8.5 V32.5" stroke="#d9cfe4" stroke-width="1.1"/>
    </g>`).join('')}</g>
    <circle cx="50" cy="40" r="4.2" fill="#b8763e" ${O('#7d4a22', 1.8)}/>
    <circle cx="49" cy="39" r="1.3" fill="#e8b882"/>`,

  bush: () => `
    <ellipse cx="50" cy="91" rx="39" ry="6" fill="rgba(40,90,30,.16)"/>
    <path d="M22 86 C14 86 12 72 20 65 C19 54 30 48 39 52 C44 41 60 41 65 52 C74 49 84 56 82 67 C90 73 87 86 78 86Z" fill="#59c455" ${O('#2d8637', 2.4)}/>
    <path d="M20 84 C34 88 68 88 80 84 C85 80 86 72 81 67 C77 77 65 81 50 81 C35 81 24 77 19 69 C15 74 15 81 20 84Z" fill="#43aa45"/>
    <circle cx="33" cy="64" r="10" fill="#72da68"/>
    <circle cx="50" cy="56" r="11" fill="#7be070"/>
    <circle cx="67" cy="64" r="9" fill="#6ad162"/>
    <path d="M40 50 Q48 45 57 48" stroke="#b6f2a6" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <path d="M25 60 Q29 56 34 57" stroke="#b6f2a6" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    ${[[33, 70, '#ff85c0', '#ffd23b'], [56, 61, '#fff6d6', '#ff9a2e'], [69, 75, '#ff85c0', '#ffd23b'], [46, 77, '#ffd23b', '#ff7e6b']].map(([x, y, c, m]) => `
      <circle cx="${x}" cy="${y - 2.6}" r="2.5" fill="${c}"/><circle cx="${x + 2.4}" cy="${y - .6}" r="2.5" fill="${c}"/>
      <circle cx="${x + 1.5}" cy="${y + 2.2}" r="2.5" fill="${c}"/><circle cx="${x - 1.5}" cy="${y + 2.2}" r="2.5" fill="${c}"/>
      <circle cx="${x - 2.4}" cy="${y - .6}" r="2.5" fill="${c}"/><circle cx="${x}" cy="${y}" r="1.8" fill="${m}"/>`).join('')}`,

  rocks: () => `
    <ellipse cx="50" cy="91" rx="40" ry="5.5" fill="rgba(40,85,35,.16)"/>
    <path d="M13 90 C11 74 22 65 36 66 C48 67 54 76 53 90Z" fill="#b7afc7" ${O('#7d758f', 2.4)}/>
    <path d="M22 89 C32 88 45 87 52 89 C53 81 49 74 43 72 C44 80 37 86 22 89Z" fill="#9c93ae"/>
    <path d="M40 90 C41 64 56 56 71 58 C84 60 88 73 87 90Z" fill="#cfc8de" ${O('#7d758f', 2.4)}/>
    <path d="M52 89 C66 89 80 89 86 89 C87 77 83 66 75 62 C77 75 68 85 52 89Z" fill="#b3abc4"/>
    <path d="M52 66 Q61 60 70 63" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".75"/>
    <path d="M23 73 Q30 69 36 71" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".65"/>
    <path d="M55 59 Q64 54 73 59 Q65 63 55 59Z" fill="#62cc5c" ${O('#2f8f3a', 1.6)}/>
    <ellipse cx="32" cy="90" rx="8" ry="4.5" fill="#dfd9ea" ${O('#8a829c', 1.8)}/>
    <path d="M17 91 Q20 82 24 89 M21 91 Q25 84 27 90 M75 91 Q79 81 83 89 M80 91 Q85 83 88 90" stroke="#4eb84b" stroke-width="2.8" fill="none" stroke-linecap="round"/>`,

  mushrooms: () => `
    <ellipse cx="50" cy="91" rx="40" ry="5" fill="rgba(40,90,30,.15)"/>
    <path d="M27 89 C27 78 29 69 30 64 L41 64 C42 70 43 79 44 89Z" fill="#fff4e2" ${O('#cfa97a', 2.2)}/>
    <path d="M37 65 L41 65 C42 71 43 80 44 88 L39 88Z" fill="#ebd5b3"/>
    <ellipse cx="35.5" cy="66" rx="19" ry="5.5" fill="#f3dfc4" ${O('#cfa97a', 1.6)}/>
    <path d="M13 66 C14 42 57 42 58 66 Q35.5 70 13 66Z" fill="#ff5b57" ${O('#c23532', 2.4)}/>
    <path d="M41 47 C52 50 57 57 57 65 Q48 67 42 66 C48 60 47 52 41 47Z" fill="#e33e3c"/>
    <path d="M21 56 Q27 48 36 47" stroke="#ffa5a0" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>
    <ellipse cx="26" cy="59" rx="3.4" ry="2.8" fill="#fffaf0"/><ellipse cx="39" cy="53" rx="3.8" ry="3" fill="#fffaf0"/><circle cx="49" cy="60" r="2.5" fill="#fffaf0"/>
    <path d="M63 89 C63 82 64 76 65 73 L73 73 C74 77 75 83 75 89Z" fill="#fff4e2" ${O('#cfa97a', 2)}/>
    <path d="M70 74 L73 74 C74 78 75 83 75 88 L71.5 88Z" fill="#ebd5b3"/>
    <path d="M54 76 C56 58 83 58 85 76 Q69.5 79 54 76Z" fill="#ff6660" ${O('#c23532', 2.2)}/>
    <circle cx="65" cy="68" r="2.6" fill="#fffaf0"/><circle cx="76" cy="70" r="2.1" fill="#fffaf0"/>
    <path d="M11 91 Q28 84 50 88 Q72 84 89 91" stroke="#5cc456" stroke-width="4.2" fill="none" stroke-linecap="round"/>
    <path d="M18 90 Q20 82 24 88 M48 89 Q50 81 53 88 M78 90 Q81 82 84 88" stroke="#3fa34a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,

  flowers: () => `
    <ellipse cx="50" cy="95" rx="42" ry="4" fill="rgba(40,90,30,.14)"/>
    ${[[20, 74, '#ff7eb6', '#d9488b', '#ffd23b', -4], [38, 63, '#ffd23b', '#d99400', '#ff7e6b', 3], [58, 69, '#9b7bff', '#6d4cd9', '#ffd23b', -3], [78, 65, '#ff647f', '#cc3554', '#ffe27a', 4], [30, 82, '#fff', '#c8bed6', '#ffd23b', 2], [68, 82, '#ff9a2e', '#d16d0c', '#fff4b8', -2]].map(([x, y, c, sc, m, dx]) => `
      <path d="M${x} 95 Q${x + dx} ${(y + 95) / 2} ${x} ${y}" stroke="#399e44" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      <path d="M${x} ${y + 12} Q${x - 8} ${y + 8} ${x - 10} ${y + 13} Q${x - 4} ${y + 16} ${x} ${y + 13}Z" fill="#62cc5c" stroke="#2f8f3a" stroke-width="1.2"/>
      <path d="M${x} ${y + 14} Q${x + 8} ${y + 10} ${x + 10} ${y + 15} Q${x + 4} ${y + 18} ${x} ${y + 15}Z" fill="#54bd51" stroke="#2f8f3a" stroke-width="1.2"/>
      ${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="${x}" cy="${y - 5.2}" rx="3.8" ry="4.8" fill="${c}" stroke="${sc}" stroke-width="1.1" transform="rotate(${a} ${x} ${y})"/>`).join('')}
      <circle cx="${x}" cy="${y}" r="3.2" fill="${m}" stroke="rgba(0,0,0,.12)" stroke-width=".8"/>
      <circle cx="${x - 1}" cy="${y - 1}" r="1" fill="#fff" opacity=".7"/>`).join('')}`,

  pines: () => `
    <ellipse cx="52" cy="95" rx="42" ry="5" fill="rgba(35,80,30,.16)"/>
    ${[[26, 95, .96, '#43b34e', '#2d8236', '#72dc70'], [58, 95, 1.16, '#39a345', '#23702c', '#66cf66'], [82, 95, .82, '#4cc056', '#2e8839', '#82e47c']].map(([x, y, k, c, sc, hi]) => `<g transform="translate(${x} ${y}) scale(${k})">
      <rect x="-4" y="-15" width="8" height="15" rx="2" fill="#9c6434" ${O('#6b3f1c', 1.8)}/>
      <rect x="0.5" y="-14" width="3" height="13" rx="1" fill="#7d4c24"/>
      <path d="M0 -72 C-7 -58 -15 -47 -21 -38 C-17 -36 -13 -36 -11 -37 C-16 -27 -21 -18 -25 -11 Q0 -6 25 -11 C21 -18 16 -27 11 -37 C13 -36 17 -36 21 -38 C15 -47 7 -58 0 -72Z" fill="${c}" ${O(sc, 2.1)}/>
      <path d="M0 -70 C6 -58 14 -47 20 -39 C15 -37 12 -37 9 -38 C14 -28 19 -19 23 -12 Q10 -9 2 -9 C5 -19 4 -29 2 -39 C4 -48 3 -58 0 -70Z" fill="${sc}" opacity=".28"/>
      <path d="M-3 -59 Q-8 -50 -13 -42 M-6 -31 Q-11 -23 -16 -16" stroke="${hi}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <circle cx="0" cy="-72" r="2.2" fill="${hi}"/>
    </g>`).join('')}`,

  sailboat: () => `
    <path d="M50 67 V15" stroke="#8a5428" stroke-width="2.8" stroke-linecap="round"/>
    <circle cx="50" cy="14" r="2.2" fill="#ffd23b" ${O('#cf8c00', 1.2)}/>
    <path d="M51 15 Q60 16 64 20 Q58 23 51 23Z" fill="#4fb3ff" ${O('#2b80c7', 1.5)}/>
    <path d="M52 21 Q74 40 77 64 Q64 62 52 64Z" fill="#fffdf8" ${O('#bdb3cc', 2)}/>
    <path d="M62 34 Q72 47 75 63 Q67 62 60 63 C63 52 64 43 62 34Z" fill="#e8e2f2"/>
    <path d="M48 26 Q32 43 27 64 Q38 62 48 64Z" fill="#fff3b5" ${O('#d9b13b', 2)}/>
    <path d="M47 31 Q38 45 34 62" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M20 68 L80 68 C78 79 71 84 63 85 L37 85 C29 84 22 79 20 68Z" fill="#ff7eb6" ${O('#d44488', 2.4)}/>
    <path d="M23 76 C38 80 62 80 77 76 C75 81 70 84 63 85 L37 85 C30 84 25 81 23 76Z" fill="#e6559a"/>
    <path d="M22 71.5 H78" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>
    <circle cx="42" cy="77.5" r="2.6" fill="#7cc8ff" stroke="#fff" stroke-width="1.2"/>
    <circle cx="58" cy="77.5" r="2.6" fill="#7cc8ff" stroke="#fff" stroke-width="1.2"/>
    <path d="M12 87 Q20 83 28 87 T44 87 T60 87 T76 87 T90 87" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".88"/>
    <path d="M22 92 Q30 89 38 92 T54 92 T70 92 T82 92" stroke="#bfe8ff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>`,

  gull: () => `
    <path d="M10 53 C22 30 38 33 50 51 C62 33 78 30 90 53 C77 42 63 45 50 57 C37 45 23 42 10 53Z" fill="#fff" ${O('#7c87a3', 2.4)}/>
    <path d="M11 52 C17 44 22 41 26 41 C21 44 17 48 11 52Z M89 52 C83 44 78 41 74 41 C79 44 83 48 89 52Z" fill="#9ea8c2"/>
    <ellipse cx="50" cy="54" rx="5.5" ry="3.8" fill="#fff" ${O('#7c87a3', 1.8)}/>
    <path d="M54 53 L60 54.5 L54 56Z" fill="#ff9a2e" ${O('#c96a0e', 1.2)}/>
    <circle cx="52" cy="53.3" r="1.2" fill="${INK}"/>`,

  butterfly: () => `
    <g class="bfly-wings">
      <path d="M49 51 C36 22 14 24 14 42 C14 55 31 58 49 55Z M51 51 C64 22 86 24 86 42 C86 55 69 58 51 55Z" fill="#ff82be" ${O('#d4428a', 2.4)}/>
      <path d="M48 53 C35 45 21 45 17 48 C21 55 35 56 48 55Z M52 53 C65 45 79 45 83 48 C79 55 65 56 52 55Z" fill="#e8589e" opacity=".45"/>
      <circle cx="28" cy="40" r="5.5" fill="#ffd23b" stroke="#fff" stroke-width="1.3"/><circle cx="72" cy="40" r="5.5" fill="#ffd23b" stroke="#fff" stroke-width="1.3"/>
      <circle cx="21" cy="48" r="2.4" fill="#fff" opacity=".8"/><circle cx="79" cy="48" r="2.4" fill="#fff" opacity=".8"/>
      <path d="M49 55 C32 55 21 66 28 74 C35 80 46 71 49 58Z M51 55 C68 55 79 66 72 74 C65 80 54 71 51 58Z" fill="#ffd23b" ${O('#d99400', 2.2)}/>
      <circle cx="34" cy="66" r="3" fill="#fff3b5"/><circle cx="66" cy="66" r="3" fill="#fff3b5"/>
    </g>
    <rect x="46.8" y="42" width="6.4" height="26" rx="3.2" fill="#5e4359" ${O(INK, 1.8)}/>
    <circle cx="50" cy="40" r="4.4" fill="#5e4359" ${O(INK, 1.8)}/>
    <circle cx="48.5" cy="39" r="1.1" fill="#fff"/><circle cx="51.5" cy="39" r="1.1" fill="#fff"/>
    <path d="M48.5 36 Q42 25 36 27 M51.5 36 Q58 25 64 27" stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <circle cx="36" cy="27" r="1.8" fill="#ff7eb6"/><circle cx="64" cy="27" r="1.8" fill="#ff7eb6"/>`,

  balloon: () => `
    <path d="M50 8 C24 8 18 39 33 56 L42 68 H58 L67 56 C82 39 76 8 50 8Z" fill="#ff7eb6" ${O('#d44488', 2.4)}/>
    <path d="M50 8 C37 14 34 42 44 68 H56 C66 42 63 14 50 8Z" fill="#ffd23b" ${O('#d99400', 1.6)}/>
    <path d="M50 8 C44 16 44 44 47 68 H53 C56 44 56 16 50 8Z" fill="#4fb3ff" ${O('#2c82c9', 1.4)}/>
    <path d="M26 35 Q38 41 50 38 Q62 41 74 35" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".88"/>
    <path d="M29 22 C24 31 25 43 32 52" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".55"/>
    <path d="M67 18 C75 29 74 44 65 56 L58 68 H53 C62 51 67 34 67 18Z" fill="#a82868" opacity=".2"/>
    <rect x="41" y="65" width="18" height="4.5" rx="2" fill="#9b7bff" ${O('#6b4ad4', 1.6)}/>
    <path d="M43 69.5 L44.5 78 M57 69.5 L55.5 78 M50 69.5 V78" stroke="#8a5a2e" stroke-width="1.6" stroke-linecap="round"/>
    <rect x="40.5" y="77" width="19" height="13" rx="3" fill="#d49b5c" ${O('#8a5628', 2)}/>
    <path d="M41.5 81.5 H58.5 M41.5 85.5 H58.5 M46.5 77.5 V89.5 M53.5 77.5 V89.5" stroke="#a66f38" stroke-width="1.2"/>
    <rect x="39" y="76" width="22" height="3.2" rx="1.5" fill="#e6b67a" ${O('#8a5628', 1.6)}/>`,

  fence: () => `
    <ellipse cx="50" cy="94" rx="45" ry="3.5" fill="rgba(40,90,30,.14)"/>
    <rect x="4" y="65" width="92" height="6.5" rx="3" fill="#f2dbb8" ${O('#c79f6e', 1.8)}/>
    <rect x="4" y="80" width="92" height="6.5" rx="3" fill="#f2dbb8" ${O('#c79f6e', 1.8)}/>
    ${[14, 32, 50, 68, 86].map((x) => `
      <path d="M${x - 5.5} 93 V61 L${x} 54 L${x + 5.5} 61 V93Z" fill="#fff7ea" ${O('#c79f6e', 2)}/>
      <path d="M${x + 1.5} 57 L${x + 5.5} 61 V92 H${x + 1.5}Z" fill="#ebd5b3"/>
      <circle cx="${x}" cy="68.2" r="1.1" fill="#b88e5c"/><circle cx="${x}" cy="83.2" r="1.1" fill="#b88e5c"/>`).join('')}
    <path d="M6 93 Q10 85 13 92 M46 93 Q50 86 54 92 M86 93 Q90 85 94 92" stroke="#5cc456" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,

  pond: () => `
    <ellipse cx="50" cy="76" rx="46" ry="20" fill="#6bc960" opacity=".45"/>
    <ellipse cx="50" cy="75" rx="44" ry="18.5" fill="#9fe3ff" ${O('#3386cc', 2.6)}/>
    <ellipse cx="50" cy="76.5" rx="39" ry="14.5" fill="#63bdf7"/>
    <ellipse cx="52" cy="78" rx="30" ry="10.5" fill="#46a5e8" opacity=".45"/>
    <path d="M22 69 Q34 64 46 67" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".65"/>
    <path d="M28 79 Q36 77 44 79 M50 84 Q58 82 65 84" stroke="#bfeaff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M66 79 m-11 0 a11 5.5 0 1 1 18 3.2 l-7 -3.2z" fill="#5ec958" ${O('#2c8536', 1.8)}/>
    <path d="M35 80 m-7 0 a7 3.5 0 1 0 11 2 l-4 -2z" fill="#4eb84b" ${O('#2c8536', 1.6)}/>
    <g transform="translate(68 74)">
      <ellipse cx="-4" cy="1" rx="3.4" ry="2" fill="#ff7eb6" stroke="#d44488" stroke-width="1" transform="rotate(-20)"/>
      <ellipse cx="4" cy="1" rx="3.4" ry="2" fill="#ff7eb6" stroke="#d44488" stroke-width="1" transform="rotate(20)"/>
      <ellipse cx="0" cy="-1.2" rx="3" ry="3.8" fill="#ffa3cc" stroke="#d44488" stroke-width="1"/>
      <circle cx="0" cy="0" r="1.6" fill="#ffd23b"/>
    </g>
    <path d="M12 75 Q8 62 11 49 M16 77 Q18 65 15 54 M8 76 Q3 66 5 57 M86 76 Q89 63 87 50 M90 77 Q95 66 93 57" stroke="#399e44" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <ellipse cx="11" cy="48" rx="2.6" ry="6.2" fill="#8f582c" ${O('#5e3618', 1.3)}/>
    <ellipse cx="87" cy="49" rx="2.6" ry="6.2" fill="#8f582c" ${O('#5e3618', 1.3)}/>
    <circle cx="24" cy="89" r="3" fill="#cfc8de" stroke="#8a829c" stroke-width="1.3"/>
    <circle cx="29" cy="91" r="2.2" fill="#b7afc7" stroke="#8a829c" stroke-width="1.1"/>`,

  sheep: () => `
    <ellipse cx="51" cy="93" rx="31" ry="4.5" fill="rgba(40,90,30,.16)"/>
    <path d="M36 78 V91 M46 80 V92 M58 80 V92 M67 78 V91" stroke="#4c3d4d" stroke-width="4.6" stroke-linecap="round"/>
    <path d="M36 89 V92 M46 90 V93 M58 90 V93 M67 89 V92" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <path d="M29 74 C22 72 22 58 31 55 C32 45 45 43 52 48 C60 43 72 47 72 57 C81 59 82 72 73 76 C72 84 60 86 52 82 C44 86 31 84 29 74Z" fill="#fffdf8" ${O('#bfb5cc', 2.4)}/>
    <path d="M31 74 C36 82 47 83 52 80 C60 84 71 81 73 74 C78 72 79 65 76 61 C74 71 65 76 52 75 C41 75 34 73 31 74Z" fill="#eae4f2"/>
    <path d="M38 53 Q44 48 51 51 M58 52 Q64 50 68 55" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <circle cx="77" cy="65" r="4.5" fill="#fffdf8" ${O('#bfb5cc', 1.8)}/>
    <ellipse cx="14" cy="60" rx="5.5" ry="3.2" fill="#5e4b61" ${O(INK, 1.8)} transform="rotate(-24 14 60)"/>
    <ellipse cx="32" cy="60" rx="5.5" ry="3.2" fill="#5e4b61" ${O(INK, 1.8)} transform="rotate(24 32 60)"/>
    <ellipse cx="14.5" cy="60.5" rx="2.6" ry="1.3" fill="#ff9ac4" transform="rotate(-24 14.5 60.5)"/>
    <ellipse cx="23" cy="63" rx="10.5" ry="9.5" fill="#5e4b61" ${O(INK, 2)}/>
    <path d="M16 55 C17 50 22 49 24 51 C27 49 31 51 31 55 C27 57 19 57 16 55Z" fill="#fffdf8" ${O('#bfb5cc', 1.6)}/>
    ${face(23, 64, 0.44, { mouth: true, eye: '#fff' })}`,

  bridge: () => `
    <path d="M8 77 Q50 47 92 77 L92 84 Q50 56 8 84Z" fill="#9c6230" ${O('#6b3f1c', 2.2)}/>
    <path d="M8 74 Q50 44 92 74" stroke="#d9a162" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M10 73 Q50 44 90 73" stroke="#f0c388" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${[18, 34, 50, 66, 82].map((x, i) => {
      const y = [67, 56, 52, 56, 67][i];
      return `<path d="M${x} ${y + 3} V${y - 16}" stroke="#7d4a22" stroke-width="3.6" stroke-linecap="round"/>
        <circle cx="${x}" cy="${y - 17}" r="2.6" fill="#d9a162" ${O('#7d4a22', 1.4)}/>`;
    }).join('')}
    <path d="M18 52 Q50 26 82 52" stroke="#7d4a22" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <path d="M18 51 Q50 25 82 51" stroke="#d9a162" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <path d="M18 60 Q50 35 82 60" stroke="#9c6230" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M4 84 Q8 76 12 83 M88 83 Q92 76 96 84" stroke="#5cc456" stroke-width="3" fill="none" stroke-linecap="round"/>`,

  boat: () => `
    <g transform="translate(6 28) scale(.55)">${shipInner({ flags: false, name: '' })}</g>
    <path d="M16 86 Q26 82 36 86 T56 86 T76 86 T88 86" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>`,
};
export const detail = (id) => svg(ART[id]());
