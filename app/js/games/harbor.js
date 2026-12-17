// ⛴️ Hafen & Schiffsreise – von Hafen zu Hafen fahren, Meerestiere entdecken, Knoten lernen, Kabine einrichten
import { state, save } from '../state.js';
import * as art from '../art.js';
import { sfx, speak } from '../audio.js';
import { PORTS, SEA_ANIMALS, SEA_QUESTIONS, SHIP_MATH, SHIP_WORDS, SHIP_PHRASES, langTasks, KNOTS, CABIN, HULLS, FUNNELS, CABIN_WALLS, CABIN_FLOORS } from '../seefahrt.js';
import { COUNTRIES, GREETINGS, GREETING_WORDS } from '../erdkunde.js';
import { api, $, esc, pick, shuffle } from '../core.js';
import { runQuiz } from './quiz.js';

const LANG = langTasks();
let quiz = null;
let mode = 'home'; // home | cabin | knots | knot
let knot = null; // { k, order, next }
let leg = null; // { shells, animals }
let sailing = false;

const sh = () => {
  // Fehlende Felder ergänzen, ohne das Objekt auszutauschen (sonst gehen laufende Änderungen verloren)
  const d = { port: 0, trips: 0, shells: 0, album: {}, knots: {}, cabin: {}, owned: {}, hull: 'red', funnel: 'yellow', seen: {} };
  state.ship ||= {};
  for (const k of Object.keys(d)) if (state.ship[k] === undefined) state.ship[k] = d[k];
  return state.ship;
};
const shipLook = () => { const s = sh(); const h = HULLS[s.hull] || HULLS.red; return { hull: h.c, hullO: h.o, funnel: (FUNNELS[s.funnel] || FUNNELS.yellow).c, name: (state.name || 'Emmi').toUpperCase().slice(0, 8) }; };
const nextIdx = () => (sh().port + 1) % PORTS.length;
const shellBar = () => `<div class="wood-bar"><span>🐚 <b id="shell-n">${sh().shells}</b> Muscheln</span>${sh().trips ? `<span>🏆 ${sh().trips}× rundum</span>` : ''}</div>`;
const seaBg = (moving) => `<div class="sea-bg ${moving ? 'moving' : ''}"><div class="sea-sun"></div><div class="sea-cloud c1"></div><div class="sea-cloud c2"></div><div class="sea-water"><div class="wave w1"></div><div class="wave w2"></div><div class="wave w3"></div></div>${moving ? `<div class="sea-ship">${art.ship(shipLook())}</div>` : ''}</div>`;

// ---------- Seekarte ----------
const LAND = [
  'M30 3 L36 4 L38 10 L41 15 L40 20 L34 22 L28 20 L31 14 L28 8Z',
  'M21 10 Q26 8 27 13 Q27 18 22 18 Q19 14 21 10Z',
  'M53 0 L64 0 L61 6 L57 9 L54 7Z',
  'M40 22 L44 20 L48 15 L54 12 L60 10 L70 6 L100 4 L100 44 L88 46 L84 50 L82 54 L79 57 L76 50 L74 44 L70 38 L64 34 L58 33 L53 35 L49 36 L45 37 L42 38 L39 41 L34 43 L30 48 L26 52 L20 53 L15 50 L13 46 L11 40 L13 34 L18 30 L26 30 L32 28 L36 26Z',
  'M54 35 L58 35 L62 40 L67 46 L72 51 L73 55 L70 57 L68 53 L64 50 L59 45 L55 39Z',
  'M0 70 L10 67 L16 63 L24 60 L34 58 L48 60 L60 64 L76 66 L90 64 L100 66 L100 70Z',
  'M46 47 Q49 46 49 50 Q48 54 46 53 Q45 50 46 47Z',
];
// Wegpunkte von Hafen i-1 nach Hafen i
function legPoints(to) {
  if (to === 0) return [...PORTS].reverse().flatMap((p, i, arr) => [[p.x, p.y], ...(i < arr.length - 1 ? [...(p.via || [])].reverse() : [])]);
  const from = PORTS[to - 1];
  return [[from.x, from.y], ...(PORTS[to].via || []), [PORTS[to].x, PORTS[to].y]];
}
const routeD = () => {
  const pts = [[PORTS[0].x, PORTS[0].y]];
  for (let i = 1; i < PORTS.length; i++) pts.push(...(PORTS[i].via || []), [PORTS[i].x, PORTS[i].y]);
  return 'M' + pts.map((p) => p.join(' ')).join(' L');
};
// Kleine Textversätze, damit kein Hafenname abgeschnitten oder überdeckt wird (Punkte bleiben exakt auf p.x/p.y)
const PORT_LBL = {
  hamburg: [2.5, -2.7, 'middle'],
  amsterdam: [-1, -2.7, 'middle'],
  lisboa: [0, -3.5, 'middle'],
  funchal: [-2.8, -3.1, 'start'],
  barcelona: [-3.4, -2.6, 'middle'],
  marseille: [-1.4, -2.7, 'middle'],
  genova: [2.4, -2.6, 'middle'],
  athina: [0, -2.8, 'middle'],
};
// Kleines gezeichnetes Schiffchen für die Seekarte (Mitte bei 0/0)
const CHART_SHIP = `
  <path d="M-4.6 1.5 Q-2.2 .8 0 1.5 T4.6 1.5" fill="none" stroke="#fff" stroke-width=".75" stroke-linecap="round" opacity=".9"/>
  <rect x="-1.2" y="-3.3" width="1.7" height="1.9" rx=".4" fill="#ffd23b" stroke="#c98500" stroke-width=".35"/>
  <rect x="-1.2" y="-3.3" width="1.7" height=".55" rx=".2" fill="#3a2a35"/>
  <rect x="-2.4" y="-2.1" width="4.8" height="1.8" rx=".7" fill="#fffdf8" stroke="#9aa4bd" stroke-width=".38"/>
  <circle cx="-1.1" cy="-1.2" r=".42" fill="#4fb3ff"/><circle cx="0" cy="-1.2" r=".42" fill="#4fb3ff"/><circle cx="1.1" cy="-1.2" r=".42" fill="#4fb3ff"/>
  <path d="M-4 -.4 L4.2 -.4 C3.9 1.1 3 1.6 1.8 1.6 L-2.4 1.6 C-3.4 1.6 -3.9 1 -4 -.4Z" fill="#ff5a66" stroke="#c43440" stroke-width=".42" stroke-linejoin="round"/>
  <path d="M-3.5 .1 H3.8" stroke="#fff" stroke-width=".42" stroke-linecap="round" opacity=".88"/>`;
function chart(pos, shipAt) {
  const [sx, sy] = shipAt || [PORTS[pos].x, PORTS[pos].y];
  return art.svg(`
    <defs>
      <linearGradient id="harbor-sea" x1="0" y1="0" x2=".3" y2="1">
        <stop offset="0" stop-color="#b4e7ff"/>
        <stop offset=".55" stop-color="#7ecaf7"/>
        <stop offset="1" stop-color="#58b0ea"/>
      </linearGradient>
      <linearGradient id="harbor-land" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fbf0cc"/>
        <stop offset="1" stop-color="#efd69e"/>
      </linearGradient>
    </defs>
    <rect width="100" height="70" rx="4" fill="url(#harbor-sea)"/>
    <g stroke="#fff" stroke-width=".28" stroke-dasharray="1.4 1.6" opacity=".42">
      <path d="M0 18 H100 M0 36 H100 M0 54 H100 M25 0 V70 M50 0 V70 M75 0 V70"/>
    </g>
    <g fill="none" stroke="#d8f4ff" stroke-width=".55" stroke-linecap="round" opacity=".68">
      <path d="M7 22 Q10 20.6 13 22 T19 22"/>
      <path d="M18 35 Q20.5 33.8 23 35 T28 35"/>
      <path d="M14 61 Q17 59.6 20 61 T26 61"/>
      <path d="M59 57 Q61.5 55.8 64 57 T69 57"/>
      <path d="M40 13 Q42 12 44 13 T48 13"/>
    </g>
    <g transform="translate(20 26)" opacity=".55">
      <path d="M-3 .8 C-2.5 -1 1 -1.2 2.4 .4 L3.7 -.6 L3.3 .8 L4 1.6 L2.4 1.1 C.8 1.5 -1.8 1.5 -3 .8Z" fill="#4692cf"/>
      <path d="M-.4 -.8 Q-.8 -2.1 -1.5 -1.9 M-.1 -.8 Q.4 -2 1 -1.8" stroke="#fff" stroke-width=".35" fill="none" stroke-linecap="round"/>
    </g>
    ${LAND.map((d) => `<path d="${d}" fill="none" stroke="#c8f0ff" stroke-width="2.1" stroke-linejoin="round" opacity=".75"/>`).join('')}
    ${LAND.map((d) => `<path d="${d}" fill="url(#harbor-land)" stroke="#cfa866" stroke-width=".75" stroke-linejoin="round"/>`).join('')}
    <path d="M48 25 Q54 22 61 24 M65 18 Q74 15 84 19 M22 39 Q27 37 32 39" fill="none" stroke="#c9b87a" stroke-width=".5" stroke-linecap="round" opacity=".45"/>
    <path d="${routeD()}" fill="none" stroke="#fff" stroke-width="1.65" stroke-dasharray="1.8 1.8" stroke-linecap="round" opacity=".7"/>
    <path d="${routeD()}" fill="none" stroke="#ff66a8" stroke-width=".95" stroke-dasharray="1.8 1.8" stroke-linecap="round"/>
    ${PORTS.map((p, i) => {
      const [dx, dy, anc] = PORT_LBL[p.id] || [0, -2.7, 'middle'];
      const been = i <= pos;
      return `<g class="cport ${been ? 'been' : ''}">
      ${p.id === 'funchal' ? `<ellipse cx="${p.x}" cy="${p.y}" rx="3.4" ry="2.4" fill="#c8f0ff" opacity=".8"/><ellipse cx="${p.x}" cy="${p.y}" rx="2.8" ry="1.9" fill="url(#harbor-land)" stroke="#cfa866" stroke-width=".6"/>` : ''}
      <circle cx="${p.x}" cy="${p.y}" r="1.85" fill="${been ? '#ff5a7a' : '#fffdf8'}" stroke="${been ? '#b82e4d' : '#7a5230'}" stroke-width=".55"/>
      <circle cx="${p.x}" cy="${p.y}" r=".65" fill="${been ? '#ffe27a' : '#9b7bff'}"/>
      <text x="${p.x + dx}" y="${p.y + dy}" text-anchor="${anc}" font-size="3" font-weight="800" fill="#3a2a35" stroke="#fffaf0" stroke-width="1.15" paint-order="stroke" stroke-linejoin="round" font-family="Nunito, sans-serif">${p.de}</text></g>`;
    }).join('')}
    <text x="11" y="66.5" font-size="2.9" font-weight="700" fill="#235c9c" stroke="#cceeff" stroke-width=".7" paint-order="stroke" font-style="italic" font-family="Nunito, sans-serif">Atlantik</text>
    <text x="53" y="64.5" font-size="2.9" font-weight="700" fill="#235c9c" stroke="#cceeff" stroke-width=".7" paint-order="stroke" font-style="italic" font-family="Nunito, sans-serif">Mittelmeer</text>
    <text x="39" y="7.5" font-size="2.9" font-weight="700" fill="#235c9c" stroke="#cceeff" stroke-width=".7" paint-order="stroke" font-style="italic" font-family="Nunito, sans-serif">Nordsee</text>
    <g id="chart-ship" transform="translate(${sx} ${sy})">${CHART_SHIP}</g>
    <g transform="translate(91 12.8)">
      <circle r="6" fill="#fffaf0" stroke="#cfa45c" stroke-width=".7"/>
      <circle r="4.9" fill="none" stroke="#ead3a2" stroke-width=".35"/>
      <path d="M-2.7 -2.7 L0 -.9 L2.7 -2.7 L.9 0 L2.7 2.7 L0 .9 L-2.7 2.7 L-.9 0Z" fill="#ffd23b" stroke="#d49400" stroke-width=".25" stroke-linejoin="round"/>
      <path d="M0 -4.8 L1.2 0 L0 4.8 L-1.2 0Z" fill="#9b7bff" stroke="#5d42b8" stroke-width=".25" stroke-linejoin="round"/>
      <path d="M-4.8 0 L0 -1.2 L4.8 0 L0 1.2Z" fill="#9b7bff" stroke="#5d42b8" stroke-width=".25" stroke-linejoin="round"/>
      <path d="M0 -4.9 L1.3 0 L0 -.3 L-1.3 0Z" fill="#ff5a66" stroke="#b82e3c" stroke-width=".25" stroke-linejoin="round"/>
      <path d="M0 -4.9 L1.3 0 L0 -.3Z" fill="#e03a48"/>
      <circle r="1" fill="#ffd23b" stroke="#a66e00" stroke-width=".25"/>
      <circle cx="-.25" cy="-.25" r=".35" fill="#fff" opacity=".85"/>
      <text y="-6.6" text-anchor="middle" font-size="2.7" font-weight="900" fill="#c43440" stroke="#fffaf0" stroke-width=".7" paint-order="stroke" font-family="Nunito, sans-serif">N</text>
      <text y="8.4" text-anchor="middle" font-size="2.1" font-weight="800" fill="#5e4b61" stroke="#fffaf0" stroke-width=".6" paint-order="stroke" font-family="Nunito, sans-serif">S</text>
      <text x="7.4" y=".8" text-anchor="middle" font-size="2.1" font-weight="800" fill="#5e4b61" stroke="#fffaf0" stroke-width=".6" paint-order="stroke" font-family="Nunito, sans-serif">O</text>
      <text x="-7.6" y=".8" text-anchor="middle" font-size="2.1" font-weight="800" fill="#5e4b61" stroke="#fffaf0" stroke-width=".6" paint-order="stroke" font-family="Nunito, sans-serif">W</text>
    </g>
    <rect x=".6" y=".6" width="98.8" height="68.8" rx="3.5" fill="none" stroke="#fffaf0" stroke-width=".65" opacity=".7"/>`,
  { vb: '0 0 100 70' });
}

// ---------- Startseite ----------
function render() {
  if (quiz || sailing) return;
  if (mode === 'cabin') return renderCabin();
  if (mode === 'knots') return renderKnots();
  if (mode === 'knot') return renderKnot();
  const s = sh();
  const here = PORTS[s.port];
  const next = PORTS[nextIdx()];
  const found = Object.keys(s.album).length;
  $('#screen').innerHTML = `
    <div class="harbor">
      ${seaBg(false)}
      ${shellBar()}
      <div class="stage-start">
        <div class="harbor-left">
          <div class="harbor-ship">${art.ship(shipLook())}</div>
          <div class="harbor-emmi">${art.avatar(api.hairColor(), '#fff', { outfit: 'casual' })}</div>
        </div>
        <div class="game-card harbor-card">
          <h1>Schiffsreise</h1>
          <div class="chart">${chart(s.port)}</div>
          <p>Du bist in <b>${here.de} ${here.flag}</b>. ${nextIdx() === 0 ? 'Jetzt geht es zurück nach' : 'Nächster Hafen:'} <b>${next.de} ${next.flag}</b></p>
          <button class="btn primary big" data-act="harbor-sail">Leinen los! ⛴️</button>
          <div class="harbor-tiles">
            <button class="htile" data-act="harbor-album"><span>🐬</span>Meeres-Album<small>${found} / ${Object.keys(SEA_ANIMALS).length}</small></button>
            <button class="htile" data-act="harbor-knots"><span>🪢</span>Knoten-Schule<small>${Object.keys(s.knots).length} / ${KNOTS.length}</small></button>
            <button class="htile" data-act="harbor-cabin"><span>${art.book('room-bed')}</span>Meine Kabine<small>${Object.keys(s.cabin).length} / ${Object.keys(CABIN).length}</small></button>
            <button class="htile" data-act="harbor-paint"><span>${art.book('paint')}</span>Schiff bemalen</button>
            <button class="htile" data-act="harbor-words"><span>${art.book('book')}</span>Wörter an Bord</button>
          </div>
        </div>
      </div>
    </div>`;
}

// ---------- Eine Etappe: Fragen unterwegs ----------
function makeLeg() {
  const s = sh();
  const score = (t) => (s.seen[t.q] || 0) + Math.random() * 2;
  const fresh = (list, n) => [...list].sort((a, b) => score(a) - score(b)).slice(0, n);
  const lang = (l) => { const t = pick(LANG.filter((x) => x.lang === l)); return { ...t, w: shuffle(t.pool.filter((x) => x !== t.a)).slice(0, 2), icoHTML: `<span>${t.ico}</span><span class="qflag">${t.flag}</span>` }; };
  return shuffle([...fresh(SEA_QUESTIONS, 2), ...fresh(SHIP_MATH, 2), lang('pt'), lang('en')]);
}

function start() {
  const s = sh();
  leg = { shells: 0, animals: [] };
  mode = 'home';
  sfx.pop();
  quiz = runQuiz({
    cls: 'harbor',
    bg: seaBg(true),
    top: shellBar,
    tasks: makeLeg(),
    onRight: (t, firstTry, btn) => {
      s.seen[t.q] = (s.seen[t.q] || 0) + (firstTry ? 1 : -1);
      const n = firstTry ? 2 : 1;
      s.shells += n;
      leg.shells += n;
      const r = btn.getBoundingClientRect();
      floatText(`+${n} 🐚`, r.left + r.width / 2, r.top);
      const el = $('#shell-n'); if (el) el.textContent = s.shells;
      if (t.kind === 'lang') {
        // Fremdwort groß zeigen und zweimal in Ruhe vorsprechen
        const lang = t.lang === 'pt' ? 'pt-PT' : 'en-GB';
        const fb = $('#qfb');
        if (fb) fb.innerHTML += ` <span class="say-big">${t.flag} ${esc(t.a)}</span>`;
        speak(t.a, lang, { queue: true });
        speak(t.a, lang, { queue: true });
      }
      // Manchmal taucht ein Meerestier auf
      else if (Math.random() < 0.4) {
        const keys = Object.keys(SEA_ANIMALS);
        const unseen = keys.filter((k) => !s.album[k]);
        const k = unseen.length && Math.random() < 0.7 ? pick(unseen) : pick(keys);
        const a = SEA_ANIMALS[k];
        const isNew = !s.album[k];
        s.album[k] = (s.album[k] || 0) + 1;
        leg.animals.push(k);
        speak(a.pt, 'pt-PT', { queue: true });
        setTimeout(() => {
          api.toast(`${isNew ? 'Neu im Album: ' : 'Da! '}${a.ico} ${a.de.replace(/^(der|die|das) /, '')} – 🇵🇹 ${a.pt}`);
          spout(a.ico);
        }, 600);
      }
      save();
    },
    onDone: (res) => { quiz = null; sail(res); },
  });
}

function floatText(text, x, y) {
  const f = document.createElement('div');
  f.className = 'float';
  f.textContent = text;
  f.style.left = x + 'px';
  f.style.top = y + 'px';
  $('#fx-layer').appendChild(f);
  setTimeout(() => f.remove(), 1300);
}
// Meerestier springt kurz aus dem Wasser
function spout(ico) {
  const f = document.createElement('div');
  f.className = 'sea-jump';
  f.textContent = ico;
  $('#fx-layer').appendChild(f);
  setTimeout(() => f.remove(), 2200);
}

// ---------- Fahrt auf der Seekarte ----------
function sail(res) {
  const s = sh();
  const to = nextIdx();
  const pts = legPoints(to);
  sailing = true;
  $('#screen').innerHTML = `
    <div class="harbor sailing">
      ${seaBg(true)}
      <div class="sail-box">
        <div class="chart big">${chart(s.port, pts[0])}</div>
        <p class="sail-note">Volle Fahrt voraus nach <b>${PORTS[to].de} ${PORTS[to].flag}</b>! 🌊</p>
      </div>
    </div>`;
  sfx.whoosh?.();
  const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = lens.reduce((a, b) => a + b, 0);
  const dur = Math.min(5200, 1400 + total * 18);
  const t0 = performance.now();
  const step = (now) => {
    if (!sailing) return;
    let d = Math.min(1, (now - t0) / dur) * total;
    let i = 0;
    while (i < lens.length - 1 && d > lens[i]) { d -= lens[i]; i++; }
    const f = lens[i] ? Math.min(1, d / lens[i]) : 1;
    const x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f;
    const y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f;
    const g = document.getElementById('chart-ship');
    if (g) g.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
    if (now - t0 < dur) requestAnimationFrame(step);
    else setTimeout(() => arrive(to, res), 350);
  };
  requestAnimationFrame(step);
}

function arrive(to, { first, total }) {
  if (!sailing) return;
  sailing = false;
  const s = sh();
  const homecoming = to === 0;
  s.port = to;
  if (homecoming) { s.trips++; s.shells += 10; }
  const p = PORTS[to];
  let stamp = '';
  if (COUNTRIES.some((c) => c.id === p.country) && !state.stamps[p.country]) { state.stamps[p.country] = true; stamp = p.flag; }
  api.quest('harbor');
  save();
  render();
  const g = GREETINGS[p.country];
  const greet = (key) => `<button class="word greet" data-act="say" data-lang="${g.tts}" data-text="${esc(g[key].say)}"><span class="gw">${GREETING_WORDS[key]}</span><span class="w">${esc(g[key].say)}${g[key].say !== g[key].show ? `<small>${esc(g[key].show)}</small>` : ''}</span><span class="how">${esc(g[key].how)}</span><span class="spk">${art.iconSpeaker()}</span></button>`;
  const animals = leg?.animals.map((k) => SEA_ANIMALS[k].ico).join(' ');
  api.roundResult({
    stars: first + 1 + (homecoming ? 10 : 0),
    title: homecoming ? `Rundreise geschafft! 🏆<br>Zurück in ${p.de}` : `Willkommen in ${p.de}!`,
    fanfare: false,
    details: `<div class="postcard">
      <div class="pc-pic"><span class="pc-sight">${p.sight}</span><span class="pc-flag">${p.flag}</span></div>
      <p class="pc-fact">${esc(p.fact)} <button class="say-btn" data-act="say" data-lang="de-DE" data-text="${esc(p.fact)}" aria-label="Vorlesen">🔊</button></p>
      ${g && p.country !== 'de' ? `<div class="words">${greet('hi')}${greet('thanks')}${greet('bye')}</div>` : ''}
    </div>
    <div class="result-row"><span>Beim ersten Versuch</span><b>${first} von ${total}</b></div>
    <div class="result-row"><span>Gesammelte Muscheln</span><b>+${leg?.shells || 0} 🐚</b></div>
    ${animals ? `<div class="result-row"><span>Gesehen</span><b>${animals}</b></div>` : ''}
    ${stamp ? `<div class="result-row"><span>Neuer Stempel im Reisepass</span><b>${stamp}</b></div>` : ''}
    ${homecoming ? '<div class="result-row"><span>Bonus für die ganze Reise</span><b>+10 ⭐ +10 🐚</b></div>' : ''}`,
    actions: `<button class="btn big" data-act="close">An Land gehen</button>
      <button class="btn primary big" data-act="harbor-again">Weiterfahren ⛴️</button>`,
  });
  speak(homecoming ? 'Rundreise geschafft!' : `Willkommen in ${p.de}!`, 'de-DE');
  if (g && p.country !== 'de') speak(g.hi.say, g.tts, { queue: true });
  api.addXP(first);
  leg = null;
}

// ---------- Meeres-Album ----------
function album() {
  const s = sh();
  sfx.pop();
  api.openModal(`
    <h2>Mein Meeres-Album 🐬</h2>
    <p class="note">Auf der Fahrt tauchen manchmal Meerestiere auf. Tipp ein Tier an!</p>
    <div class="album-grid">${Object.entries(SEA_ANIMALS).map(([k, a]) => s.album[k]
      ? `<button class="album-card" data-act="harbor-animal" data-k="${k}"><span>${a.ico}</span><small>${esc(a.de.replace(/^(der|die|das) /, ''))}</small></button>`
      : '<span class="album-card missing"><span>?</span></span>').join('')}</div>`);
}
function animalCard(k) {
  const a = SEA_ANIMALS[k];
  sfx.pop();
  api.openModal(`
    <div class="big-ico">${art.emoji(a.ico)}</div>
    <h2>${esc(a.de.replace(/^./, (c) => c.toUpperCase()))}</h2>
    <p class="pc-fact">${esc(a.fact)} <button class="say-btn" data-act="say" data-lang="de-DE" data-text="${esc(a.fact)}" aria-label="Vorlesen">🔊</button></p>
    ${api.wordRows({ pt: a.pt, en: a.en, de: a.de })}
    <div class="btn-row"><button class="btn big" data-act="harbor-album">← Zum Album</button></div>`);
  speak(a.pt, 'pt-PT');
}

// ---------- Wörter an Bord ----------
function words() {
  sfx.pop();
  const row = (w) => `<div class="sw-row"><span class="sw-ico">${w.ico}</span><span class="sw-de">${esc(w.de)}</span>
    <button class="word pt" data-act="say" data-lang="pt-PT" data-text="${esc(w.pt)}"><span class="flag">🇵🇹</span><span class="w">${esc(w.pt)}</span></button>
    <button class="word" data-act="say" data-lang="en-GB" data-text="${esc(w.en)}"><span class="flag">🇬🇧</span><span class="w">${esc(w.en)}</span></button></div>`;
  api.openModal(`
    <h2>Wörter an Bord 💬</h2>
    <p class="note">Tipp ein Wort an, dann hörst du es.</p>
    <div class="ship-words">${SHIP_WORDS.map(row).join('')}<h3>Sätze für die Reise</h3>${SHIP_PHRASES.map(row).join('')}</div>`, { cls: 'wide' });
}

// ---------- Knoten-Schule ----------
function renderKnots() {
  const s = sh();
  $('#screen').innerHTML = `
    <div class="harbor">
      ${seaBg(false)}
      ${shellBar()}
      <div class="stage-start">
        <div class="game-card">
          <h1>Knoten-Schule 🪢</h1>
          <p>Seeleute müssen viele Knoten können! Bring die Schritte in die richtige Reihenfolge.</p>
          <div class="knot-list">${KNOTS.map((k) => `<button class="htile" data-act="harbor-knot" data-k="${k.id}"><span>${k.ico}</span>${esc(k.de)}${s.knots[k.id] ? '<small>✓ gelernt</small>' : '<small>+3 🐚</small>'}</button>`).join('')}</div>
          <button class="btn" data-act="harbor-home">← Zurück zum Hafen</button>
        </div>
      </div>
    </div>`;
}
function startKnot(id) {
  const k = KNOTS.find((x) => x.id === id);
  knot = { k, order: shuffle(k.steps.map((_, i) => i)), next: 0 };
  mode = 'knot';
  sfx.pop();
  render();
  speak('Was kommt zuerst?', 'de-DE');
}
function renderKnot() {
  const { k, order, next } = knot;
  $('#screen').innerHTML = `
    <div class="harbor">
      ${seaBg(false)}
      ${shellBar()}
      <div class="stage-start">
        <div class="game-card knot-card">
          <h1>${k.ico} ${esc(k.de)}</h1>
          <p class="note">Tipp die Schritte in der richtigen Reihenfolge an.</p>
          <ol class="knot-done">${k.steps.map((st, i) => `<li class="${i < next ? 'ok' : ''}">${i < next ? esc(st) : '…'}</li>`).join('')}</ol>
          <div class="knot-opts">${order.filter((i) => i >= next).map((i) => `<button class="kopt" data-act="harbor-step" data-i="${i}">${esc(k.steps[i])}</button>`).join('')}</div>
          <button class="btn ghost" data-act="harbor-knots">← Andere Knoten</button>
        </div>
      </div>
    </div>`;
}
function knotStep(el) {
  const i = Number(el.dataset.i);
  if (i !== knot.next) {
    el.classList.add('wrong');
    sfx.wrong();
    setTimeout(() => el.classList.remove('wrong'), 600);
    api.toast(knot.next === 0 ? 'Was macht man ganz am Anfang? 🤔' : 'Hmm, was kommt direkt danach?');
    return;
  }
  sfx.correct();
  speak(knot.k.steps[i], 'de-DE');
  knot.next++;
  if (knot.next < knot.k.steps.length) return renderKnot();
  const s = sh();
  const firstTime = !s.knots[knot.k.id];
  s.knots[knot.k.id] = (s.knots[knot.k.id] || 0) + 1;
  s.shells += 3;
  save();
  renderKnot();
  api.roundResult({
    stars: firstTime ? 3 : 1,
    title: firstTime ? 'Neuer Knoten gelernt!' : 'Super geknotet!',
    picture: `<div class="big-ico">${art.emoji(knot.k.ico)}</div>`,
    fanfare: false,
    details: `<p class="big">${esc(knot.k.de)} – 🇵🇹 ${esc(knot.k.pt)}</p>
    <div class="result-row"><span>Belohnung</span><b>+3 🐚 ${firstTime ? '+3 ⭐' : '+1 ⭐'}</b></div>
    <p class="note">Probier den Knoten doch mal mit einer echten Schnur aus! 🧶</p>`,
    actions: `<button class="btn big" data-act="harbor-knots">Noch ein Knoten</button><button class="btn primary big" data-act="harbor-home">Zum Hafen</button>`,
  });
  speak(knot.k.pt, 'pt-PT');
  api.addXP(2);
}

// ---------- Kabine ----------
// Kabine: kaufen, und im Einrichten-Modus verschieben, Größe ändern, spiegeln, wegräumen, Wand und Boden wählen
let cEdit = false;
let cSel = null;
let cPanel = 'wall';
const cabinData = () => { const s = sh(); s.cabinPos ||= {}; s.cabinHidden ||= {}; return s; };
const cPlace = (k) => { const c = CABIN[k]; const p = cabinData().cabinPos[k] || {}; return { x: p.x ?? c.x, y: p.y ?? c.y, s: c.s * (p.k || 1), flip: !!p.flip }; };
const citemStyle = (k) => { const q = cPlace(k); return `left:${q.x}%;top:${q.y}%;width:${q.s}%;z-index:${Math.round(q.y)}${q.flip ? ';--flip:-1' : ''}`; };

function cabinArt(k) {
  const shared = { bed: 'room-bed', teddy: 'room-teddy', plant: 'room-plant', globe: 'earth', map: 'map-icon' };
  return art.book(shared[k] || k);
}

function renderCabin() {
  const s = cabinData();
  const items = Object.entries(CABIN);
  const owned = items.filter(([k]) => s.cabin[k]).map(([k]) => k);
  const shown = owned.filter((k) => !s.cabinHidden[k]);
  const stored = owned.filter((k) => s.cabinHidden[k]);
  if (cSel && !shown.includes(cSel)) cSel = null;
  const wall = CABIN_WALLS[s.cabinWall] || CABIN_WALLS.blue;
  const floor = CABIN_FLOORS[s.cabinFloor] || CABIN_FLOORS.wood;
  let bar;
  if (!cEdit) {
    bar = `<button class="btn" data-act="harbor-home">← Zurück</button>
      <button class="btn primary" data-act="cabin-edit">✏️ Einrichten</button>
      ${items.map(([k, c]) => s.cabin[k]
    ? `<button class="cshop own" data-act="harbor-citem" aria-label="${esc(c.de)}" data-k="${k}"><span>${cabinArt(k)}</span><small>✓</small></button>`
    : `<button class="cshop ${s.shells >= c.price ? '' : 'poor'}" data-act="harbor-buy" aria-label="${esc(c.de)} · ${c.price} Muscheln" data-k="${k}"><span>${cabinArt(k)}</span><small>${c.price} 🐚</small></button>`).join('')}`;
  } else {
    const tab = (id, label) => `<button class="tab ${cPanel === id ? 'active' : ''}" data-act="cabin-panel" data-p="${id}">${label}</button>`;
    let list;
    if (cPanel === 'wall') list = Object.entries(CABIN_WALLS).map(([id, w]) => `<button class="swatch-card ${(s.cabinWall || 'blue') === id ? 'sel' : ''}" data-act="cabin-wall" data-id="${id}"><span style="background:${w.css}"></span><b>${esc(w.de)}</b></button>`).join('');
    else if (cPanel === 'floor') list = Object.entries(CABIN_FLOORS).map(([id, w]) => `<button class="swatch-card ${(s.cabinFloor || 'wood') === id ? 'sel' : ''}" data-act="cabin-floor" data-id="${id}"><span style="background:${w.css}"></span><b>${esc(w.de)}</b></button>`).join('');
    else list = stored.length ? stored.map((k) => `<button class="cshop" data-act="cabin-unstore" aria-label="${esc(CABIN[k].de)} aufstellen" data-k="${k}"><span>${cabinArt(k)}</span><small>aufstellen</small></button>`).join('') : '<p class="note">Die Seekiste ist leer. Wenn du etwas wegräumst, landet es hier.</p>';
    bar = `<button class="btn primary" data-act="cabin-edit-done">✓ Fertig</button>
      <div class="edit-panel"><div class="edit-tabs">${tab('wall', '🎨 Wand')}${tab('floor', '🟫 Boden')}${tab('store', `🧳 Seekiste (${stored.length})`)}</div><div class="furn-list">${list}</div></div>`;
  }
  const tools = cEdit && cSel ? (() => { const q = cPlace(cSel); return `<div class="furn-tools" style="left:${q.x}%;top:${Math.max(2, q.y - q.s * 0.9 - 12)}%">
      <button data-act="cabin-size" data-d="-1" aria-label="Kleiner">➖</button><button data-act="cabin-size" data-d="1" aria-label="Größer">➕</button>
      <button data-act="cabin-flip" aria-label="Spiegeln">↔️</button><button data-act="cabin-store" aria-label="Wegräumen">🧳</button></div>`; })() : '';
  $('#screen').innerHTML = `
    <div class="harbor cabin-scene ${cEdit ? 'editing' : ''}">
      ${shellBar()}
      ${cEdit ? '<div class="edit-hint">✋ Schieb die Sachen mit dem Finger herum. Tipp eins an, dann kannst du es größer, kleiner oder spiegeln.</div>' : ''}
      <div class="cabin" id="cabin">
        <div class="cabin-wall" style="background:${wall.css}"></div>
        <div class="porthole"><div class="ph-sea"><span class="ph-fish">🐟</span></div></div>
        <div class="cabin-shelf"></div>
        <div class="cabin-floor" style="background:${floor.css}"></div>
        ${shown.map((k) => `<button aria-label="${esc(CABIN[k].de)}" class="citem ci-${k} ${cSel === k ? 'sel' : ''}" ${cEdit ? '' : 'data-act="harbor-citem"'} data-k="${k}" style="${citemStyle(k)}">${cabinArt(k)}</button>`).join('')}
        ${tools}
        <div class="cabin-bubble" id="cabin-bubble"></div>
      </div>
      <div class="cabin-shop">${bar}</div>
    </div>`;
  if (cEdit) { cabinDrag(); cabinToolsInside(); }
}

function cabinToolsInside() {
  const t = $('.furn-tools'); const room = $('#cabin');
  if (!t || !room) return;
  const r = room.getBoundingClientRect(); const b = t.getBoundingClientRect();
  if (b.left < r.left + 4) t.style.left = `${((b.width / 2 + 4) / r.width) * 100}%`;
  else if (b.right > r.right - 4) t.style.left = `${100 - ((b.width / 2 + 4) / r.width) * 100}%`;
}

function cabinDrag() {
  const room = $('#cabin');
  room?.querySelectorAll('.citem').forEach((el) => {
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      const k = el.dataset.k;
      const r = room.getBoundingClientRect();
      const start = { x: e.clientX, y: e.clientY };
      const q = cPlace(k);
      let moved = false;
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* ältere Geräte */ }
      el.classList.add('dragging');
      const move = (ev) => {
        if (Math.abs(ev.clientX - start.x) + Math.abs(ev.clientY - start.y) > 6) moved = true;
        if (!moved) return;
        const x = Math.min(96, Math.max(4, q.x + ((ev.clientX - start.x) / r.width) * 100));
        const y = Math.min(94, Math.max(8, q.y + ((ev.clientY - start.y) / r.height) * 100));
        const s = cabinData();
        s.cabinPos[k] = { ...(s.cabinPos[k] || {}), x, y };
        el.setAttribute('style', citemStyle(k));
        room.querySelector('.furn-tools')?.remove();
      };
      const up = () => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerup', up);
        el.removeEventListener('pointercancel', up);
        el.classList.remove('dragging');
        if (moved) { save(); sfx.pop(); cSel = k; } else { cSel = cSel === k ? null : k; sfx.tick(); }
        renderCabin();
      };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
    });
  });
}

function buyCabin(k) {
  const s = sh();
  const c = CABIN[k];
  if (s.shells < c.price) { sfx.wrong(); api.toast(`Dafür brauchst du ${c.price} 🐚 – sammle unterwegs noch ${c.price - s.shells} Muscheln!`); return; }
  s.shells -= c.price;
  s.cabin[k] = true;
  save();
  sfx.coin();
  api.confetti(20);
  renderCabin();
  sayCabin(k);
}
function sayCabin(k) {
  const c = CABIN[k];
  const b = $('#cabin-bubble');
  if (b) { b.innerHTML = `${c.ico} 🇵🇹 ${esc(c.pt)} · 🇬🇧 ${esc(c.en)}`; b.style.left = `${Math.min(78, Math.max(22, c.x))}%`; b.style.top = `${Math.max(8, c.y - 14)}%`; b.classList.add('show'); }
  speak(c.pt, 'pt-PT');
}

// ---------- Schiff bemalen ----------
function paint() {
  const s = sh();
  const opt = (field, id, o) => {
    const own = !o.price || s.owned[`${field}:${id}`];
    const sel = s[field] === id;
    const sw = o.c === 'rainbow' ? 'linear-gradient(90deg,#ff5a5a,#ffd23b,#62cc5c,#4fb3ff,#9b7bff)' : o.c;
    return `<button class="paint-opt ${sel ? 'sel' : ''}" data-act="harbor-color" data-f="${field}" data-id="${id}"><span class="swatch" style="background:${sw}"></span>${o.de}${own ? (sel ? ' ✓' : '') : `<small>${o.price} 🐚</small>`}</button>`;
  };
  api.openModal(`
    <h2>Schiff bemalen 🎨</h2>
    <div class="paint-ship">${art.ship(shipLook())}</div>
    <h3>Rumpf</h3><div class="paint-row">${Object.entries(HULLS).map(([id, o]) => opt('hull', id, o)).join('')}</div>
    <h3>Schornstein</h3><div class="paint-row">${Object.entries(FUNNELS).map(([id, o]) => opt('funnel', id, o)).join('')}</div>
    <p class="note">Du hast <b>${s.shells}</b> 🐚</p>
    <div class="btn-row"><button class="btn primary big" data-act="harbor-paint-done">Fertig</button></div>`);
}
function setColor(field, id) {
  const s = sh();
  const o = (field === 'hull' ? HULLS : FUNNELS)[id];
  const key = `${field}:${id}`;
  if (o.price && !s.owned[key]) {
    if (s.shells < o.price) { sfx.wrong(); api.toast(`Dafür brauchst du ${o.price} 🐚`); return; }
    s.shells -= o.price;
    s.owned[key] = true;
    sfx.coin();
  } else sfx.pop();
  s[field] = id;
  save();
  paint();
}

export default {
  id: 'harbor',
  label: 'Hafen',
  render,
  leave() { quiz?.stop(); quiz = null; sailing = false; mode = 'home'; },
  actions: {
    'harbor-sail': () => start(),
    'harbor-again': () => { api.closeModal(); start(); },
    'harbor-album': () => album(),
    'harbor-animal': (el) => animalCard(el.dataset.k),
    'harbor-words': () => words(),
    'harbor-knots': () => { api.closeModal(); mode = 'knots'; knot = null; render(); },
    'harbor-knot': (el) => startKnot(el.dataset.k),
    'harbor-step': (el) => knotStep(el),
    'harbor-home': () => { api.closeModal(); mode = 'home'; cEdit = false; cSel = null; render(); },
    'harbor-cabin': () => { mode = 'cabin'; cEdit = false; cSel = null; sfx.pop(); render(); },
    'cabin-edit': () => { cEdit = true; cSel = null; cPanel = 'wall'; sfx.pop(); renderCabin(); },
    'cabin-edit-done': () => { cEdit = false; cSel = null; save(); api.toast('Deine Kabine ist wunderschön! ⚓✨'); renderCabin(); },
    'cabin-panel': (el) => { cPanel = el.dataset.p; sfx.tick(); renderCabin(); },
    'cabin-wall': (el) => { cabinData().cabinWall = el.dataset.id; save(); sfx.pop(); renderCabin(); },
    'cabin-floor': (el) => { cabinData().cabinFloor = el.dataset.id; save(); sfx.pop(); renderCabin(); },
    'cabin-size': (el) => { const p = (cabinData().cabinPos[cSel] ||= {}); p.k = Math.round(Math.min(1.8, Math.max(0.6, (p.k || 1) + Number(el.dataset.d) * 0.15)) * 100) / 100; save(); sfx.tick(); renderCabin(); },
    'cabin-flip': () => { const p = (cabinData().cabinPos[cSel] ||= {}); p.flip = !p.flip; save(); sfx.tick(); renderCabin(); },
    'cabin-store': () => { cabinData().cabinHidden[cSel] = true; cSel = null; save(); sfx.pop(); renderCabin(); },
    'cabin-unstore': (el) => { delete cabinData().cabinHidden[el.dataset.k]; cSel = el.dataset.k; save(); sfx.pop(); renderCabin(); },
    'harbor-buy': (el) => buyCabin(el.dataset.k),
    'harbor-citem': (el) => sayCabin(el.dataset.k),
    'harbor-paint': () => paint(),
    'harbor-color': (el) => setColor(el.dataset.f, el.dataset.id),
    'harbor-paint-done': () => { api.closeModal(); render(); },
  },
  quiz: () => quiz,
  quit: () => { quiz?.stop(); quiz = null; leg = null; render(); },
};
