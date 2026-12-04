// Ekran startowy
import { TEXTS } from '../data/texts.js';
import { state } from '../core/state.js';
import { startGame } from '../core/flow.js';
import { el, button, fold, asset, img } from '../core/assets.js';
import { CONFIG } from '../data/config.js';
import { knowledgeButtons } from '../ui/catalog.js';
import { brandHeader, organizer, gameLogo, binSign } from '../ui/brand.js';

function infoCard(title, content) {
  const veil = el('div', 'veil');
  const card = el('div', 'card info-card pop');
  card.append(el('h2', '', title), content, button('Rozumiem', 'btn-primary', () => veil.remove()));
  veil.append(card);
  return veil;
}

function howTo() {
  const list = el('ol', 'how-list');
  TEXTS.start.howTo.forEach((step) => list.append(el('li', '', step)));
  return infoCard('Jak grać', list);
}

function classMode() {
  const body = el('div', '');
  const label = el('label', 'class-code', 'Kod klasy (opcjonalnie): ');
  const input = el('input', '');
  input.maxLength = 8;
  input.placeholder = 'np. 2B';
  input.value = state.classCode;
  input.addEventListener('input', () => { state.classCode = input.value.trim().toUpperCase(); });
  label.append(input);
  body.append(el('p', '', TEXTS.start.classMode), label);
  return infoCard('Tryb klasowy', body);
}

export default {
  id: 'start',
  type: 'screen',
  mount(root) {
    const background = CONFIG.START_BG ? img(`assets/img/start-bg.${CONFIG.IMG_EXT}`, '', '', 'start-bg') : '';
    const hero = el('div', 'start-hero');
    const buttons = el('div', 'start-buttons');
    buttons.append(
      button('▶ Graj', 'btn-primary btn-big', startGame),
      button('❓ Jak grać', 'btn-ghost', () => root.append(howTo())),
      button('🏫 Tryb klasowy', 'btn-ghost', () => root.append(classMode())),
      button('🎬 Demo', 'btn-hazard', () => { location.search = '?demo=start'; }),
    );
    const body = el('div', 'law-body');
    body.append(asset('city', 'battery_bin', '🔋', 'Pojemnik na baterie', 'law-img'), el('p', '', TEXTS.law.rule),
      asset('city', 'ewaste_bin', '♻️', 'Pojemnik na elektroodpady', 'law-img'));
    const law = fold(TEXTS.law.title, body);
    law.classList.add('law-box');
    law.querySelector('summary').prepend(binSign('bin-sign'));
    hero.append(gameLogo(), el('p', 'subtitle', TEXTS.start.subtitle), buttons, knowledgeButtons(root), law);
    const street = el('div', 'start-street');
    street.append(asset('city', 'battery_truck', '🚛', 'Transport baterii', 'start-truck'), asset('city', 'ewaste_truck', '🚚', 'Pojazd zbiórki', 'start-bus'));
    root.append(background, brandHeader(), organizer(), hero, street, el('footer', 'credits', TEXTS.final.credits));
  },
  unmount() {},
};
