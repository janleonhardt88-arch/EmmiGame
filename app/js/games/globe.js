// ✈️ Flughafen – auf der Weltkarte ein Land antippen, hinfliegen, Fragen beantworten, Stempel sammeln
import { state, save } from '../state.js';
import * as art from '../art.js';
import { sfx, speak, speechDone } from '../audio.js';
import { COUNTRIES, allGeoTasks, GREETINGS, GREETING_WORDS, inCountry } from '../erdkunde.js';
import { LAND, SHAPES } from '../worldmap.js';
import { api, $, esc, shuffle } from '../core.js';
import { runQuiz } from './quiz.js';

const ROUND = 6;
const ALL = allGeoTasks();
let quiz = null;
let flying = false;
let view = null; // 'world' | 'europe'
let target = null;

// Lage der Stecknadeln (Länge, Breite) – bei kleinen Ländern etwas zur Landesmitte geschoben
const LONLAT = {
  de: [10.4, 51.2], pt: [-8.2, 39.6], fr: [2.4, 46.8], es: [-3.7, 40.2], it: [12.6, 42.6], gb: [-1.8, 52.8], at: [14.6, 47.6],
  ch: [8.2, 46.8], nl: [5.4, 52.3], dk: [9.4, 56.1], pl: [19.4, 52.1], gr: [22.2, 39.4], se: [15.6, 61.5], ie: [-8, 53.2],
  br: [-50, -10], us: [-98, 39], ca: [-100, 58], mx: [-102, 23.5], ar: [-65, -35], jp: [138.5, 36.5], cn: [104, 34],
  in: [79, 22], au: [134, -25], eg: [30, 26.5], za: [24, -29.5],
};
const XY = (id) => [LONLAT[id][0] + 180, 90 - LONLAT[id][1]];
const EUROPE = new Set(COUNTRIES.filter((c) => c.cont === 'Europa').map((c) => c.id));
const VIEWS = { world: [0, 8, 360, 150], europe: [152, 25, 72, 30] };
const here = () => state.geoAt || 'de';
const byId = (id) => COUNTRIES.find((c) => c.id === id);
const level = () => Math.min(3, Math.max(1, state.geoLevel || 1));
const cname = (c) => c.de.replace(/^(die|der|das) /, (m) => m[0].toUpperCase() + m.slice(1));

const top = () => `<div class="wood-bar"><span>🛂 <b>${Object.keys(state.stamps).length}</b> / ${COUNTRIES.length} Stempel</span><span>📍 ${byId(here()).flag} ${esc(byId(here()).de.replace(/^(die|der|das) /, ''))}</span></div>`;
const bg = '<div class="globe-bg"></div>';

// Kleines Flugzeug, zeigt nach rechts
const PLANE = `<g class="plane-ico">
  <path d="M-1.2 -.9 L-4 -5.1 Q-3.2 -5.8 -1.8 -5.2 L2.5 -.9Z M-1.2 .9 L-4 5.1 Q-3.2 5.8 -1.8 5.2 L2.5 .9Z" fill="#ff7eb6" stroke="#c93d7d" stroke-width=".36" stroke-linejoin="round"/>
  <path d="M-2.2 -4.7 L-3.6 -4.9 L-1.4 -1.2 L-.4 -1.2Z M-2.2 4.7 L-3.6 4.9 L-1.4 1.2 L-.4 1.2Z" fill="#ffd23b"/>
  <path d="M-5.4 -.7 L-7.4 -3 Q-6.8 -3.4 -5.8 -3 L-3.6 -.7Z M-5.4 .7 L-7.4 3 Q-6.8 3.4 -5.8 3 L-3.6 .7Z" fill="#ff7eb6" stroke="#c93d7d" stroke-width=".34" stroke-linejoin="round"/>
  <path d="M-6.4 -.9 L3.8 -1.3 C6.2 -1.2 7.4 -.5 7.4 0 C7.4 .5 6.2 1.2 3.8 1.3 L-6.4 .9 Q-7.2 0 -6.4 -.9Z" fill="#fffdf8" stroke="#6f607a" stroke-width=".38" stroke-linejoin="round"/>
  <path d="M-6.2 .2 L4.2 .4 C5.8 .4 6.8 .2 7.2 0 C6.9 .6 5.6 1.1 3.8 1.2 L-6.2 .8Z" fill="#e6deef"/>
  <path d="M-5.6 0 L3.4 0" stroke="#ff7eb6" stroke-width=".42" stroke-linecap="round"/>
  <path d="M3.6 -.9 C4.8 -.9 5.5 -.4 5.5 0 C5.5 .4 4.8 .9 3.6 .9 C4.1 .4 4.1 -.4 3.6 -.9Z" fill="#4fb3ff" stroke="#2c7ec4" stroke-width=".24"/>
  <circle cx="2" cy="-.05" r=".48" fill="#7cc8ff" stroke="#3b8fd6" stroke-width=".16"/>
  <circle cx=".4" cy="-.05" r=".48" fill="#7cc8ff" stroke="#3b8fd6" stroke-width=".16"/>
  <circle cx="-1.2" cy="-.05" r=".48" fill="#7cc8ff" stroke="#3b8fd6" stroke-width=".16"/>
  <circle cx="-2.8" cy="-.05" r=".48" fill="#7cc8ff" stroke="#3b8fd6" stroke-width=".16"/>
  <path d="M-4.6 -.75 H2.8" stroke="#fff" stroke-width=".32" stroke-linecap="round" opacity=".85"/>
</g>`;

function mapSvg({ fly = false } = {}) {
  const [vx, vy, vw, vh] = VIEWS[view];
  const k = vw / 360 * 1.6; // Größe der Nadeln passend zum Ausschnitt
  const pins = COUNTRIES.filter((c) => (view === 'europe' ? EUROPE.has(c.id) : !EUROPE.has(c.id)));
  const pin = (c) => {
    const [x, y] = XY(c.id);
    const done = state.stamps[c.id];
    const isHere = c.id === here();
    const fill = isHere ? '#ff7eb6' : done ? '#ffd954' : '#fffdf8';
    const stroke = isHere ? '#c93877' : done ? '#d48d00' : '#5f83a8';
    return `<g class="pin ${done ? 'done' : ''} ${isHere ? 'here' : ''}" ${fly ? '' : `data-act="globe-pick" data-id="${c.id}"`} transform="translate(${x} ${y}) scale(${k})">
      <circle r="4.8" fill="${fill}" stroke="${stroke}" stroke-width=".62"/>
      <path d="M-1.5 4.4 L0 6.3 L1.5 4.4Z" fill="${fill}" stroke="${stroke}" stroke-width=".42" stroke-linejoin="round"/>
      <circle r="4.1" fill="${fill}"/>
      <path d="M-2.7 -2.6 A3.7 3.7 0 0 1 2.2 -3" fill="none" stroke="#fff" stroke-width=".65" stroke-linecap="round" opacity=".75"/>
      <text y="1.85" text-anchor="middle" font-size="5.2">${c.flag}</text>
      ${done ? '<circle cx="3.7" cy="-3.5" r="1.95" fill="#62cc5c" stroke="#fff" stroke-width=".48"/><path d="M2.8 -3.5 L3.5 -2.75 L4.65 -4.15" stroke="#fff" stroke-width=".62" stroke-linecap="round" stroke-linejoin="round" fill="none"/>' : ''}
    </g>`;
  };
  const eu = view === 'world' ? `<g class="pin cluster" ${fly ? '' : 'data-act="globe-view" data-v="europe"'} transform="translate(193 38) scale(${k})">
      <rect x="-15.4" y="-6.2" width="30.8" height="12.4" rx="6.2" fill="#9b7bff" stroke="#fff" stroke-width=".85"/>
      <rect x="-14.4" y="-5.2" width="28.8" height="10.4" rx="5.2" fill="none" stroke="#6845d6" stroke-width=".45" opacity=".7"/>
      <path d="M-10.5 -4.2 H10.5" stroke="#fff" stroke-width=".7" stroke-linecap="round" opacity=".38"/>
      <text x="-2.2" y="1.7" text-anchor="middle" font-size="4.7" font-weight="800" fill="#fff" font-family="Nunito, sans-serif">Europa</text>
      <g transform="translate(9.4 -.3)"><circle r="2.2" fill="#d9f0ff" stroke="#fff" stroke-width=".65"/><path d="M1.6 1.6 L3.2 3.2" stroke="#fff" stroke-width=".85" stroke-linecap="round"/></g></g>` : '';
  const shapes = Object.entries(SHAPES).map(([id, d]) => {
    if (!state.stamps[id] && id !== here()) return '';
    const isHere = id === here();
    return `<path d="${d}" fill="${isHere ? '#ffa1ca' : '#ffe26e'}" stroke="${isHere ? '#d43d7e' : '#d98d00'}" stroke-width="${0.34 * vw / 72}" stroke-linejoin="round"/>`;
  }).join('');
  const grid = view === 'world'
    ? `<g stroke="#fff" stroke-width=".45" opacity=".32" fill="none">
        <path d="M0 90 H360" stroke-dasharray="3 2.5" stroke-width=".7" opacity=".75"/>
        <path d="M0 45 H360 M0 135 H360 M60 0 V180 M120 0 V180 M180 0 V180 M240 0 V180 M300 0 V180" stroke-dasharray="2 3"/>
      </g>
      <g fill="none" stroke="#dbf5ff" stroke-width=".95" stroke-linecap="round" opacity=".55">
        <path d="M22 80 Q28 77.5 34 80 T46 80"/>
        <path d="M132 108 Q138 105.5 144 108 T156 108"/>
        <path d="M242 126 Q248 123.5 254 126 T266 126"/>
        <path d="M312 68 Q318 65.5 324 68 T336 68"/>
      </g>
      <g transform="translate(34 132)" opacity=".88">
        <circle r="11" fill="#fffaf0" stroke="#cfa45c" stroke-width="1.1"/>
        <circle r="8.8" fill="none" stroke="#ead3a2" stroke-width=".6"/>
        <path d="M-4.6 -4.6 L0 -1.5 L4.6 -4.6 L1.5 0 L4.6 4.6 L0 1.5 L-4.6 4.6 L-1.5 0Z" fill="#ffd23b"/>
        <path d="M0 -8.5 L2.1 0 L0 8.5 L-2.1 0Z M-8.5 0 L0 -2.1 L8.5 0 L0 2.1Z" fill="#9b7bff"/>
        <path d="M0 -8.8 L2.2 0 L0 -.4 L-2.2 0Z" fill="#ff5a66"/>
        <circle r="1.7" fill="#ffd23b" stroke="#b57a00" stroke-width=".45"/>
        <text y="-12.4" text-anchor="middle" font-size="4.6" font-weight="900" fill="#fff" stroke="#3d7eb8" stroke-width="1.3" paint-order="stroke" font-family="Nunito, sans-serif">N</text>
      </g>`
    : `<g stroke="#fff" stroke-width=".18" stroke-dasharray="1 1.3" opacity=".35" fill="none">
        <path d="M150 35 H230 M150 45 H230 M170 20 V60 M190 20 V60 M210 20 V60"/>
      </g>`;
  return art.svg(`
    <defs>
      <radialGradient id="globe-ocean" cx="50%" cy="40%" r="72%">
        <stop offset="0" stop-color="#c9f0ff"/>
        <stop offset=".55" stop-color="#87cef6"/>
        <stop offset="1" stop-color="#5cb2ea"/>
      </radialGradient>
      <linearGradient id="globe-land" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#cff0a5"/>
        <stop offset="1" stop-color="#a8de7d"/>
      </linearGradient>
    </defs>
    <rect x="-20" y="-20" width="400" height="220" fill="url(#globe-ocean)"/>
    ${grid}
    <path d="${LAND}" fill="none" stroke="#d8f6ff" stroke-width="${1.2 * vw / 120}" stroke-linejoin="round" opacity=".78"/>
    <path d="${LAND}" fill="url(#globe-land)" stroke="#6cb558" stroke-width="${0.48 * vw / 120}" stroke-linejoin="round"/>
    ${shapes}
    <path id="fly-trail" d="" fill="none" stroke="#ff5a7a" stroke-width="${vw / 220}" stroke-dasharray="${vw / 110} ${vw / 110}" stroke-linecap="round"/>
    ${pins.map(pin).join('')}${eu}
    <g id="fly-plane" transform="translate(-50 -50)"><g transform="scale(${k * 1.25})">${PLANE}</g></g>`,
  { vb: VIEWS[view].join(' '), par: 'xMidYMid slice' });
}

function render() {
  if (quiz || flying) return;
  if (!view) view = EUROPE.has(here()) ? 'europe' : 'world';
  $('#screen').innerHTML = `
    <div class="globe airport">
      ${bg}
      ${top()}
      <div class="wmap-box">
        <div class="wmap-head">
          <b>Wohin fliegen wir? ✈️</b>
          <div class="wmap-tabs">
            <button class="tab ${view === 'world' ? 'active' : ''}" data-act="globe-view" data-v="world">🌍 Welt</button>
            <button class="tab ${view === 'europe' ? 'active' : ''}" data-act="globe-view" data-v="europe">🇪🇺 Europa</button>
            <button class="tab" data-act="globe-pass">🛂 Reisepass</button>
          </div>
        </div>
        <div class="wmap-scroll"><div class="wmap">${mapSvg()}</div></div>
        <p class="note">Tipp auf eine Flagge, dann fliegst du hin! Für jedes Land gibt es einen Stempel.</p>
      </div>
    </div>`;
  centerOn(here());
}

// Auf schmalen Bildschirmen ist die Karte breiter als der Bildschirm: zum Land scrollen
function centerOn(id) {
  const sc = $('.wmap-scroll');
  if (!sc || sc.scrollWidth <= sc.clientWidth) return;
  const [vx, , vw] = VIEWS[view];
  const f = (XY(id)[0] - vx) / vw;
  sc.scrollLeft = Math.max(0, f * sc.scrollWidth - sc.clientWidth / 2);
}

function pick(id) {
  const c = byId(id);
  sfx.pop();
  if (id === here()) { api.toast(`Hier bist du gerade: ${c.flag} ${cname(c)}`); return countryCard(id); }
  api.openModal(`
    <div class="country-card"><div class="flag-huge">${c.flag}</div></div>
    <h2>Flug nach ${esc(cname(c))}?</h2>
    <p class="big">🌍 ${esc(c.cont)} ${state.stamps[c.id] ? '· ✅ Stempel hast du schon' : '· 🛂 Neuer Stempel!'}</p>
    <div class="btn-row">
      <button class="btn big" data-act="close">Lieber nicht</button>
      <button class="btn primary big" data-act="globe-fly" data-id="${id}">Abflug! ✈️</button>
    </div>`);
  speak(c.pt, 'pt-PT');
}

// ---------- Flug ----------
function fly(id) {
  api.closeModal();
  target = id;
  const from = here();
  view = EUROPE.has(from) && EUROPE.has(id) ? 'europe' : 'world';
  flying = true;
  $('#screen').innerHTML = `
    <div class="globe airport">
      ${bg}
      ${top()}
      <div class="wmap-box">
        <div class="wmap-head"><b>Wir fliegen nach ${byId(id).flag} ${esc(cname(byId(id)))} … 🌤️</b></div>
        <div class="wmap-scroll"><div class="wmap">${mapSvg({ fly: true })}</div></div>
      </div>
    </div>`;
  sfx.whoosh?.();
  const [x0, y0] = XY(from);
  const [x1, y1] = XY(id);
  // Bogen: Kontrollpunkt über der Mitte
  const d = Math.hypot(x1 - x0, y1 - y0);
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 - d * 0.35;
  const P = (t) => [(1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1, (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1];
  const dur = Math.min(4200, 1800 + d * (view === 'europe' ? 60 : 14));
  const t0 = performance.now();
  const plane = document.getElementById('fly-plane');
  const trail = document.getElementById('fly-trail');
  const step = (now) => {
    if (!flying) return;
    const t = Math.min(1, (now - t0) / dur);
    const e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
    const [x, y] = P(e);
    const [xa, ya] = P(Math.min(1, e + 0.01));
    const ang = Math.atan2(ya - y, xa - x) * 180 / Math.PI;
    plane?.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${ang.toFixed(1)})`);
    const pts = []; for (let i = 0; i <= 24; i++) pts.push(P(e * i / 24).map((v) => v.toFixed(2)).join(' '));
    trail?.setAttribute('d', 'M' + pts.join(' L'));
    centerOn2(x);
    if (t < 1) requestAnimationFrame(step);
    else setTimeout(() => land(id), 400);
  };
  requestAnimationFrame(step);
}
function centerOn2(x) {
  const sc = $('.wmap-scroll');
  if (!sc || sc.scrollWidth <= sc.clientWidth) return;
  const [vx, , vw] = VIEWS[view];
  sc.scrollLeft = Math.max(0, ((x - vx) / vw) * sc.scrollWidth - sc.clientWidth / 2);
}

function land(id) {
  if (!flying) return;
  flying = false;
  sfx.correct();
  const c = byId(id);
  const g = GREETINGS[id];
  speak(welcome(c), 'de-DE');
  if (g && id !== 'de') speak(g.hi.say, g.tts, { queue: true });
  // Begrüßung ausreden lassen, dann geht es mit den Fragen los
  const head = $('.wmap-head b');
  if (head) head.textContent = `🛬 ${welcome(c)}${g && id !== 'de' ? ` ${g.hi.show}!` : ''}`;
  Promise.race([speechDone(), new Promise((r) => setTimeout(r, 6000))])
    .then(() => new Promise((r) => setTimeout(r, 500)))
    .then(() => { if (!flying && !quiz && api.screen() === 'globe') startQuiz(id); });
}

export const welcome = (c) => `Willkommen ${inCountry(c)}!`;

// ---------- Fragen im Land ----------
function makeRound(id) {
  const lv = level();
  const mine = shuffle(ALL.filter((t) => t.country?.id === id && t.kind !== 'flag')).slice(0, 3);
  const pool = ALL.filter((t) => t.level <= lv && t.country?.id !== id && t.kind !== 'greet');
  const rest = shuffle(pool).slice(0, ROUND - mine.length);
  return shuffle([...mine, ...rest]).map((t) => {
    if (t.w) return t;
    const wrong = shuffle(t.pool.filter((x) => x !== t.a)).slice(0, 2);
    return { ...t, w: wrong, icoHTML: ['flag', 'capital', 'cont', 'greet'].includes(t.kind) ? `<span class="flag-big">${t.ico}</span>` : null };
  });
}

function adapt(ok) {
  if (state.geoAuto === false) return;
  state.geoLevel = level();
  if (ok) {
    state.gStreak = (state.gStreak || 0) + 1; state.gWrong = 0;
    if (state.gStreak >= 8 && state.geoLevel < 3) { state.geoLevel++; state.gStreak = 0; }
  } else {
    state.gWrong = (state.gWrong || 0) + 1; state.gStreak = 0;
    if (state.gWrong >= 3 && state.geoLevel > 1) { state.geoLevel--; state.gWrong = 0; }
  }
}

function startQuiz(id) {
  quiz = runQuiz({
    cls: 'globe',
    bg: `<div class="globe-bg"></div><div class="landed-flag">${byId(id).flag}</div>`,
    top,
    tasks: makeRound(id),
    onRight: (t, firstTry) => {
      adapt(firstTry);
      const c = t.country;
      if (c) {
        const fb = $('#qfb');
        const g = GREETINGS[c.id];
        if (t.kind === 'greet') {
          if (fb) fb.innerHTML = `<span class="good">${c.flag} ${esc(t.greet.say)}${t.greet.say !== t.greet.show ? ` (${esc(t.greet.show)})` : ''} – sprich: <i>${esc(t.greet.how)}</i></span>`;
          speak(t.greet.say, t.tts, { queue: true });
        } else {
          if (fb) fb.innerHTML = `<span class="good">${c.flag} 🇵🇹 ${esc(c.pt)} · 🇬🇧 ${esc(c.en)}${g && c.id !== 'de' ? ` · 👋 ${esc(g.hi.show)}!` : ''}</span>`;
          speak(c.pt, 'pt-PT', { queue: true });
        }
      }
      save();
    },
    onDone: (res) => finish(id, res),
  });
}

// Länderkarte: Namen, Hauptstadt und Grüße zum Anhören
function cardHtml(id) {
  const c = byId(id);
  const g = GREETINGS[id];
  const row = (key) => `<button class="word greet" data-act="say" data-lang="${g.tts}" data-text="${esc(g[key].say)}">
      <span class="gw">${GREETING_WORDS[key]}</span><span class="w">${esc(g[key].say)}${g[key].say !== g[key].show ? `<small>${esc(g[key].show)}</small>` : ''}</span><span class="how">${esc(g[key].how)}</span><span class="spk">${art.iconSpeaker()}</span></button>`;
  return `
    <div class="country-card">
      <div class="flag-huge">${c.flag}</div>
      <h2>${esc(cname(c))}</h2>
      <div class="country-facts">
        <span>🏙️ Hauptstadt: <b>${esc(c.capital)}</b></span>
        <span>🌍 Kontinent: <b>${esc(c.cont)}</b></span>
        <span>🗣️ Sprache: <b>${esc(g.lang)}</b></span>
      </div>
      <div class="words">${row('hi')}${row('bye')}${row('thanks')}</div>
      <p class="note">🇵🇹 ${esc(c.pt)} · 🇬🇧 ${esc(c.en)}</p>
    </div>`;
}
function countryCard(id) {
  sfx.pop();
  api.openModal(cardHtml(id));
  const g = GREETINGS[id];
  speak(g.hi.say, g.tts);
}

function passport() {
  sfx.pop();
  api.openModal(`
    <h2>Mein Reisepass 🛂</h2>
    <p class="note">${Object.keys(state.stamps).length} von ${COUNTRIES.length} Ländern. Tipp auf einen Stempel!</p>
    <div class="stamps big">${COUNTRIES.map((c) => state.stamps[c.id]
      ? `<button class="stamp" data-act="globe-country" data-id="${c.id}" title="${esc(c.de)}">${c.flag}</button>`
      : '<span class="stamp missing">?</span>').join('')}</div>`);
}

function finish(id, { first, total }) {
  quiz = null;
  const isNew = !state.stamps[id];
  state.stamps[id] = true;
  state.geoAt = id;
  view = EUROPE.has(id) ? 'europe' : 'world';
  api.quest('globe');
  save();
  render();
  api.confetti(isNew ? 80 : 40);
  sfx.fanfare();
  api.openModal(`
    ${cardHtml(id)}
    <div class="result-row"><span>Beim ersten Versuch</span><b>${first} von ${total}</b></div>
    ${isNew ? `<div class="result-row"><span>Neuer Stempel im Reisepass</span><b>${byId(id).flag} +3 ⭐</b></div>` : ''}
    <div class="btn-row">
      <button class="btn primary big" data-act="close">Weiterreisen ✈️</button>
    </div>`, { cls: 'celebrate' });
  setTimeout(() => api.addStars(first + 1 + (isNew ? 3 : 0)), 400);
  api.addXP(first);
}

export default {
  id: 'globe',
  label: 'Flughafen',
  render,
  leave() { quiz?.stop(); quiz = null; flying = false; },
  actions: {
    'globe-pick': (el) => pick(el.dataset.id),
    'globe-fly': (el) => fly(el.dataset.id),
    'globe-view': (el) => { view = el.dataset.v; sfx.tick(); render(); },
    'globe-pass': () => passport(),
    'globe-country': (el) => countryCard(el.dataset.id),
  },
  quiz: () => quiz,
  quit: () => { quiz?.stop(); quiz = null; render(); },
};
