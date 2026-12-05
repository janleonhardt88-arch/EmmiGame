// 🏡 Daten fürs Häuschen: Bauschritte und Möbel
export const HOUSE_STAGES = [
  { de: 'Fundament', wood: 8, stars: 0, txt: 'Zuerst kommt ein stabiles Fundament aus Steinen.' },
  { de: 'Wände', wood: 15, stars: 0, txt: 'Aus Holzbrettern werden die Wände.' },
  { de: 'Dach', wood: 15, stars: 5, txt: 'Ein Dach schützt vor Regen.' },
  { de: 'Tür und Fenster', wood: 10, stars: 10, txt: 'Damit du hinein kannst und Licht hast.' },
  { de: 'Schornstein und Blumen', wood: 8, stars: 15, txt: 'Zum Schluss wird es richtig gemütlich.' },
];

// Möbel: Bild, Namen, Preis (Holz/Sterne) und Platz im Zimmer (Zimmer im Format 16:10).
// zone 'wall': Mitte bei x/y · zone 'floor': steht mit der Unterkante auf Höhe b · zone 'ceil': hängt von der Decke
// zone 'flat': liegt auf dem Boden (Teppich). Alle Angaben in Prozent, s = Breite in % der Zimmerbreite.
export const FURNITURE = {
  rug: { svg: 'rug', de: 'der Teppich', pt: 'o tapete', en: 'rug', wood: 0, stars: 15, zone: 'flat', x: 50, y: 89, s: 36 },
  bed: { ico: '🛏️', de: 'das Bett', pt: 'a cama', en: 'bed', wood: 10, stars: 0, zone: 'floor', x: 14, b: 86, s: 23 },
  sofa: { ico: '🛋️', de: 'das Sofa', pt: 'o sofá', en: 'sofa', wood: 12, stars: 10, zone: 'floor', x: 50, b: 80, s: 19 },
  table: { svg: 'table', de: 'der Tisch', pt: 'a mesa', en: 'table', wood: 8, stars: 0, zone: 'floor', x: 75, b: 97, s: 15 },
  chair: { ico: '🪑', de: 'der Stuhl', pt: 'a cadeira', en: 'chair', wood: 5, stars: 0, zone: 'floor', x: 89, b: 97, s: 10 },
  shelf: { svg: 'shelf', de: 'das Bücherregal', pt: 'a estante', en: 'bookshelf', wood: 8, stars: 5, zone: 'wall', x: 87, y: 30, s: 13 },
  lamp: { svg: 'ceilingLamp', de: 'die Lampe', pt: 'o candeeiro', en: 'lamp', wood: 2, stars: 8, zone: 'ceil', x: 37, s: 7 },
  picture: { ico: '🖼️', de: 'das Bild', pt: 'o quadro', en: 'picture', wood: 2, stars: 10, zone: 'wall', x: 25, y: 30, s: 10 },
  clock: { ico: '🕰️', de: 'die Uhr', pt: 'o relógio', en: 'clock', wood: 3, stars: 10, zone: 'wall', x: 70, y: 22, s: 7 },
  mirror: { ico: '🪞', de: 'der Spiegel', pt: 'o espelho', en: 'mirror', wood: 3, stars: 12, zone: 'wall', x: 8, y: 34, s: 9 },
  plant: { ico: '🪴', de: 'die Pflanze', pt: 'a planta', en: 'plant', wood: 0, stars: 8, zone: 'floor', x: 95, b: 82, s: 8 },
  teddy: { ico: '🧸', de: 'der Teddy', pt: 'o ursinho de peluche', en: 'teddy bear', wood: 0, stars: 12, zone: 'floor', x: 38, b: 95, s: 7 },
  tv: { svg: 'tvStand', de: 'der Fernseher', pt: 'a televisão', en: 'TV', wood: 0, stars: 25, zone: 'floor', x: 33, b: 80, s: 11 },
  piano: { ico: '🎹', de: 'das Klavier', pt: 'o piano', en: 'piano', wood: 15, stars: 20, zone: 'floor', x: 69, b: 80, s: 13 },
  // Deko zum Verschönern
  flowers: { ico: '💐', de: 'der Blumenstrauß', pt: 'o ramo de flores', en: 'bouquet', wood: 0, stars: 6, zone: 'floor', x: 60, b: 92, s: 7 },
  balloons: { ico: '🎈', de: 'der Luftballon', pt: 'o balão', en: 'balloon', wood: 0, stars: 5, zone: 'floor', x: 4, b: 84, s: 7 },
  kite: { ico: '🪁', de: 'der Drachen', pt: 'o papagaio de papel', en: 'kite', wood: 1, stars: 8, zone: 'wall', x: 60, y: 18, s: 8 },
  trophy: { ico: '🏆', de: 'der Pokal', pt: 'a taça', en: 'trophy', wood: 0, stars: 15, zone: 'floor', x: 82, b: 70, s: 6 },
  yarn: { ico: '🧶', de: 'das Wollknäuel', pt: 'o novelo de lã', en: 'ball of wool', wood: 0, stars: 4, zone: 'floor', x: 46, b: 97, s: 5 },
  rainbow: { ico: '🌈', de: 'der Regenbogen', pt: 'o arco-íris', en: 'rainbow', wood: 0, stars: 10, zone: 'wall', x: 40, y: 14, s: 11 },
  star: { ico: '🌟', de: 'der Stern', pt: 'a estrela', en: 'star', wood: 0, stars: 5, zone: 'wall', x: 18, y: 12, s: 6 },
  cat: { ico: '🐈', de: 'die Katze', pt: 'o gato', en: 'cat', wood: 0, stars: 20, zone: 'floor', x: 24, b: 96, s: 8 },
};

// Hilfsfunktion für gekachelte SVG-Muster (ohne Anführungszeichen, passend für style="background:...")
const tile = (w, h, body, bg = '', size = `${w}px ${h}px`) =>
  `url('data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`)}') 0 0 / ${size}${bg ? `, ${bg}` : ''}`;

// Tapeten und Böden zum Aussuchen (CSS-Hintergründe mit SVG-Mustern)
export const WALLS = {
  pink: { de: 'Rosa Streifen', css: tile(48, 48, '<rect width="24" height="48" fill="#ffd9e7"/><path d="M23.5 0 V48 M47.5 0 V48" stroke="#fff4f8" stroke-width="1.4"/><circle cx="12" cy="12" r="2.2" fill="#fff" opacity=".6"/><circle cx="36" cy="36" r="2.2" fill="#ff9cc8" opacity=".45"/>', '#ffecf3') },
  dots: { de: 'Blaue Punkte', css: tile(40, 40, '<circle cx="10" cy="10" r="5" fill="#9cd0ff"/><circle cx="8.5" cy="8.5" r="1.6" fill="#fff" opacity=".65"/><circle cx="30" cy="30" r="5" fill="#7fc0ff"/><circle cx="28.5" cy="28.5" r="1.6" fill="#fff" opacity=".65"/><circle cx="30" cy="10" r="2.2" fill="#bfe0ff"/><circle cx="10" cy="30" r="2.2" fill="#bfe0ff"/>', '#ebf6ff') },
  mint: { de: 'Mintgrün', css: tile(48, 48, '<rect width="24" height="48" fill="#ccf0e1"/><path d="M12 10 L16 14 L12 18 L8 14Z M36 30 L40 34 L36 38 L32 34Z" fill="#fff" opacity=".65"/><path d="M24 0 V48" stroke="#b6e5d2" stroke-width="1.2"/>', '#e3f9f0') },
  sun: { de: 'Sonnengelb', css: tile(48, 48, '<g stroke="#ffbc3b" stroke-width="1.6" stroke-linecap="round"><path d="M14 5 V8 M14 20 V23 M5 14 H8 M20 14 H23 M7.6 7.6 L9.8 9.8 M18.2 18.2 L20.4 20.4 M20.4 7.6 L18.2 9.8 M9.8 18.2 L7.6 20.4"/></g><circle cx="14" cy="14" r="4.5" fill="#ffd23b" stroke="#e6a100" stroke-width="1"/><circle cx="12.8" cy="12.8" r="1.3" fill="#fff" opacity=".7"/><circle cx="37" cy="36" r="3" fill="#fff" opacity=".8"/><circle cx="37" cy="12" r="1.8" fill="#ffe07a"/>', '#fff5cc') },
  stars: { de: 'Sternenhimmel', css: tile(56, 56, '<path d="M14 6 L16.2 11.4 L22 11.8 L17.5 15.5 L18.9 21.2 L14 18.1 L9.1 21.2 L10.5 15.5 L6 11.8 L11.8 11.4Z" fill="#ffe26a" stroke="#e0a619" stroke-width=".8" stroke-linejoin="round"/><path d="M43 30 A6.5 6.5 0 1 1 36.5 40 A5 5 0 1 0 43 30Z" fill="#fff5b8"/><path d="M42 12 L43.4 15.6 L47 17 L43.4 18.4 L42 22 L40.6 18.4 L37 17 L40.6 15.6Z" fill="#fff" opacity=".9"/><circle cx="16" cy="42" r="1.8" fill="#cbbdff"/><circle cx="29" cy="24" r="1.4" fill="#fff" opacity=".8"/><circle cx="50" cy="48" r="1.5" fill="#ffe26a"/>', 'linear-gradient(#5c4ab8, #7b66d4)') },
  hearts: { de: 'Herzchen', css: tile(44, 44, '<path d="M13 18 C13 18 6 13.6 6 9.5 C6 6.8 8.3 5.2 10.6 6.4 C11.8 7 12.6 8 13 9 C13.4 8 14.2 7 15.4 6.4 C17.7 5.2 20 6.8 20 9.5 C20 13.6 13 18 13 18Z" fill="#ff84ba" stroke="#e2559a" stroke-width=".9" stroke-linejoin="round"/><path d="M9 8.5 Q10 7.2 11.5 8" stroke="#fff" stroke-width="1" fill="none" stroke-linecap="round" opacity=".75"/><path d="M35 40 C35 40 28 35.6 28 31.5 C28 28.8 30.3 27.2 32.6 28.4 C33.8 29 34.6 30 35 31 C35.4 30 36.2 29 37.4 28.4 C39.7 27.2 42 28.8 42 31.5 C42 35.6 35 40 35 40Z" fill="#ffb0d6" stroke="#e86ea8" stroke-width=".9" stroke-linejoin="round"/><circle cx="35" cy="11" r="1.8" fill="#ffc4e0"/><circle cx="13" cy="34" r="1.8" fill="#ffc4e0"/>', '#fff2f7') },
  rainbow: { de: 'Regenbogen', css: tile(64, 48, '<path d="M12 24 C8 24 7 18 12 17 C13 13 20 13 22 16 C26 16 27 24 22 24Z" fill="#fff" opacity=".72"/><path d="M44 42 C40 42 39 36 44 35 C45 31 52 31 54 34 C58 34 59 42 54 42Z" fill="#fff" opacity=".68"/><circle cx="48" cy="14" r="1.8" fill="#fff" opacity=".75"/>', 'linear-gradient(90deg, #ffd1de, #ffe6c2, #fff6c2, #d8f5cf, #d2ecff, #e7dcff)') },
  wood: { de: 'Holzwand', css: tile(64, 48, '<path d="M31.5 0 V48 M63.5 0 V48" stroke="#d9bc94" stroke-width="1.6"/><path d="M8 0 Q11 24 8 48 M20 0 Q17 24 20 48 M42 0 Q45 24 42 48 M54 0 Q51 24 54 48" stroke="#e6cca6" stroke-width="1.2" fill="none" opacity=".75"/><circle cx="16" cy="10" r="1.2" fill="#cca97a" opacity=".6"/><circle cx="48" cy="34" r="1.2" fill="#cca97a" opacity=".6"/>', '#f5e4ca') },
};
export const FLOORS = {
  wood: { de: 'Holz', css: tile(64, 40, '<rect width="32" height="40" fill="#dca96c"/><rect x="32" width="32" height="40" fill="#d49e60"/><path d="M0 0 H64 M32 0 V40 M63.5 0 V40 M0 20 H32 M32 32 H64" stroke="#b37b40" stroke-width="1.4"/><path d="M8 6 Q15 10 24 8 M38 14 Q48 18 58 14 M6 30 Q16 33 26 29" stroke="#c78f50" stroke-width="1.1" fill="none" opacity=".65"/>', '#d9a466') },
  light: { de: 'Helles Holz', css: tile(64, 40, '<rect width="32" height="40" fill="#f3d8ad"/><rect x="32" width="32" height="40" fill="#eccd9d"/><path d="M0 0 H64 M32 0 V40 M63.5 0 V40 M0 22 H32 M32 10 H64" stroke="#cfa872" stroke-width="1.3"/><path d="M7 10 Q16 14 25 10 M39 26 Q49 29 58 25" stroke="#dfb984" stroke-width="1.1" fill="none" opacity=".7"/>', '#f0d2a4') },
  tiles: { de: 'Fliesen', css: tile(40, 40, '<rect width="20" height="20" fill="#fffdf8"/><rect x="20" y="20" width="20" height="20" fill="#fffdf8"/><rect x="20" width="20" height="20" fill="#d2ebff"/><rect y="20" width="20" height="20" fill="#d2ebff"/><path d="M2 2 H18 M22 22 H38 M22 2 H38 M2 22 H18" stroke="#fff" stroke-width="1.2" opacity=".7"/><path d="M20 0 V40 M0 20 H40 M39.5 0 V40 M0 39.5 H40" stroke="#b5d7f2" stroke-width="1"/>', '#e6f4ff') },
  carpet: { de: 'Blauer Teppich', css: tile(28, 28, '<path d="M0 14 L14 0 L28 14 L14 28Z" fill="none" stroke="#a8cdf7" stroke-width="1" opacity=".55"/><circle cx="14" cy="14" r="1.5" fill="#fff" opacity=".45"/><circle cx="0" cy="0" r="1.2" fill="#6f9ad4" opacity=".45"/>', '#89b4ec') },
  pinkc: { de: 'Rosa Teppich', css: tile(28, 28, '<path d="M0 14 L14 0 L28 14 L14 28Z" fill="none" stroke="#ffd2e7" stroke-width="1" opacity=".6"/><circle cx="14" cy="14" r="1.5" fill="#fff" opacity=".5"/><circle cx="0" cy="0" r="1.2" fill="#df82ae" opacity=".4"/>', '#f7a5c9') },
  grass: { de: 'Wiese', css: tile(44, 36, '<path d="M8 16 Q9 10 12 15 M11 16 Q13 9 15 15 M29 31 Q31 24 33 30 M32 31 Q35 25 36 30" stroke="#5eb348" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="32" cy="11" r="2.8" fill="#fff"/><circle cx="32" cy="11" r="1.3" fill="#ffd23b"/><circle cx="12" cy="29" r="2.2" fill="#fff" opacity=".85"/><circle cx="12" cy="29" r="1" fill="#ffd23b"/>', '#84d466') },
};
