// Rozbiórka: żetony surowców do właściwych pojemników
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { MATERIALS, PRODUCTS } from '../data/items.js';
import { scoreDecision, addMaterial, addHazardous, hazardPoints } from '../core/state.js';
import { emit } from '../core/events.js';
import { el, materialImg, productImg, pick, shuffle } from '../core/assets.js';
import { play } from '../core/sfx.js';

const BATTERY = { name: 'Bateria', emoji: '🔋' };
const PRODUCTS_MS = 1500;
const say = (text, mood) => emit('say', { text, mood });
const defOf = (id) => (id === 'battery' ? BATTERY : MATERIALS[id]);

function shake(node) {
  node.classList.remove('shake');
  void node.offsetWidth;
  node.classList.add('shake');
}

// targets: { copper: node, …, hazard: node }
export function dismantlePanel({ def, targets, timer, onMaterial, onBattery, onDone }) {
  const panel = el('div', 'dismantle pop');
  const tray = el('div', 'tray');
  const ids = [...def.materials, ...(def.containsBattery ? ['battery'] : [])];
  let remaining = ids.length;
  let selected = null;

  function select(chip) {
    selected?.classList.remove('selected');
    selected = chip;
    chip?.classList.add('selected');
  }

  function finished() {
    const out = el('div', 'outcome pop');
    out.append(el('h3', '', 'Z tego powstanie:'));
    const row = el('div', 'outcome-row');
    def.products.forEach((id) => {
      const card = el('figure', '');
      card.append(productImg(id, PRODUCTS[id], 'product-img'), el('figcaption', '', PRODUCTS[id].name));
      row.append(card);
    });
    out.append(row);
    panel.replaceChildren(out);
    play('good');
    timer.later(PRODUCTS_MS, onDone);
  }

  function drop(target) {
    if (!selected) { say('Najpierw kliknij żeton, potem pojemnik.', 'neutral'); return; }
    const chip = selected;
    const id = chip.dataset.material;
    const battery = id === 'battery';
    const good = target === (battery ? 'hazard' : id);
    if (!good) {
      scoreDecision(false, CONFIG.POINTS.materialWrong, 'materialWrong');
      shake(targets[target]);
      play('bad');
      say(pick(TEXTS.reactions.materialWrong), 'worried');
      return;
    }
    select(null);
    chip.remove();
    if (battery) { addHazardous(); onBattery(); } else { addMaterial(id); onMaterial(id); }
    scoreDecision(true, battery ? hazardPoints() : CONFIG.POINTS.materialOk, 'material');
    play(battery ? 'hazard' : 'clink');
    say(pick(battery ? TEXTS.reactions.hazardOk : TEXTS.reactions.materialOk), 'happy');
    remaining -= 1;
    if (!remaining) { api.active = false; finished(); }
  }

  shuffle(ids).forEach((id) => {
    const chip = el('button', `chip chip-${id}`);
    chip.type = 'button';
    chip.draggable = true;
    chip.dataset.material = id;
    chip.append(materialImg(id, defOf(id), 'chip-img'), el('span', '', defOf(id).name));
    chip.addEventListener('click', () => select(chip));
    chip.addEventListener('dragstart', (e) => { select(chip); e.dataTransfer.setData('text/plain', id); });
    tray.append(chip);
  });

  panel.append(
    el('p', 'tray-hint', TEXTS.safety.noDiy),
    el('p', 'tray-hint', 'Kliknij żeton, potem pojemnik (albo przeciągnij).'), tray,
  );
  const api = { node: panel, drop, active: true };
  return api;
}
