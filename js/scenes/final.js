// Finał: wynik, statystyki, misje i tablica wyników
import { TEXTS } from '../data/texts.js';
import { MATERIALS } from '../data/items.js';
import { RECIPES } from '../data/recipes.js';
import { state, cityLoop } from '../core/state.js';
import { startGame, backToStart } from '../core/flow.js';
import { el, button, materialImg, timers } from '../core/assets.js';
import { loadRecords, saveRecord, topRecords } from '../core/records.js';
import { loopMeter } from '../ui/meter.js';
import { knowledgeButtons } from '../ui/catalog.js';
import { quizCard } from '../ui/quiz.js';
import { soundButtons } from '../ui/sound.js';
import { badgesCard } from '../ui/badges.js';
import { brandHeader, factsCard, gameLogo } from '../ui/brand.js';

let timer = null;

function stats() {
  const box = el('div', 'card final-stats');
  const points = Object.values(state.network).filter(Boolean).length;
  [
    `♻️ Wróciło do obiegu: ${state.returned} szt. (${state.recoveredKg.toFixed(1)} kg)`,
    `🗑️ Stracone: ${state.lost} szt.`,
    `🔋 Baterie w specjalnym zakładzie: ${state.batteriesDone}`,
    `🏫 Punkty w sieci: ${points}/3 · ⭐ zdobyte łącznie: ${state.earned}`,
  ].forEach((line) => box.append(el('p', '', line)));
  const row = el('div', 'summary-chips');
  Object.entries(MATERIALS).forEach(([id, m]) => {
    const chip = el('span', `badge mat-${id}`);
    chip.append(materialImg(id, m, 'badge-img'), el('span', '', `${m.name} ×${state.recovered[id]}`));
    row.append(chip);
  });
  box.append(row);
  const made = Object.keys(state.built).map((id) => RECIPES[id].name);
  if (made.length) box.append(el('p', '', `🏗️ Zbudowane z odzysku: ${made.join(', ')}`));
  return box;
}

function missions() {
  const box = el('div', 'card final-missions');
  box.append(el('h3', '', '🏠 Do zrobienia w domu'));
  const taken = TEXTS.missions.filter((m) => state.missionsAccepted.includes(m.id));
  if (!taken.length) box.append(el('p', '', 'Brak podjętych misji. Następnym razem?'));
  taken.forEach((m) => {
    const label = el('label', 'check');
    const input = el('input', '');
    input.type = 'checkbox';
    label.append(input, el('span', '', `${m.title} – ${m.desc}`));
    box.append(label);
  });
  return box;
}

function table(list, own) {
  const best = topRecords(list, state.classCode);
  const node = el('table', 'records');
  best.forEach((r, i) => {
    const tr = el('tr', r === own ? (i === 0 ? 'own record' : 'own') : '');
    [`${i + 1}.`, r.nick, r.klasa || '', `${r.obieg}%`, `${r.punkty} ⭐`, r === own && i === 0 ? '🏆 rekord!' : '']
      .forEach((text) => tr.append(el('td', '', text)));
    node.append(tr);
  });
  if (!best.length) node.append(el('caption', '', 'Jeszcze nikt się nie zapisał.'));
  return node;
}

function records() {
  const box = el('div', 'card final-records');
  const title = state.classCode ? `Tablica klasy ${state.classCode}` : 'Najlepsze wyniki';
  const form = el('form', 'nick-form');
  const nick = el('input', '');
  nick.maxLength = 12;
  nick.placeholder = 'Twój nick';
  nick.required = true;
  const save = el('button', 'btn btn-primary btn-small', 'Zapisz wynik');
  form.append(nick, save);
  let list = table(loadRecords());
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nick.value.trim();
    if (!name) return;
    const own = { nick: name, obieg: cityLoop(), punkty: state.earned, klasa: state.classCode, data: new Date().toISOString().slice(0, 10) };
    const next = table(saveRecord(own), own);
    list.replaceWith(next);
    list = next;
    form.remove();
  });
  box.append(el('h3', '', title), form, list);
  return box;
}

// powrót i dźwięk w jednym rzędzie, żeby nic się nie nakładało
function bottomRow() {
  const row = el('div', 'final-row');
  row.append(button('Ekran startowy', 'btn-ghost btn-small', backToStart), ...soundButtons());
  return row;
}

export default {
  id: 'final',
  type: 'screen',
  mount(root) {
    timer = timers();
    const value = cityLoop();
    const tier = TEXTS.final.tiers.find((t) => value >= t.min);
    const side = el('div', 'final-side');
    side.append(
      brandHeader(), gameLogo(), loopMeter(0, value, timer), el('h2', '', tier.title), el('p', 'verdict', tier.text),
      button('Zagraj jeszcze raz', 'btn-primary btn-big', startGame),
      bottomRow(),
    );
    const main = el('div', 'final-main');
    main.append(stats(), badgesCard(), factsCard(), quizCard(), knowledgeButtons(root), missions(), records());
    root.append(side, main, el('footer', 'credits', TEXTS.final.credits));
  },
  unmount() { timer?.clear(); },
};
