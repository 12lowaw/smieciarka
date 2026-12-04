// Krótki quiz na koniec gry. Pierwsza odpowiedź w danych jest poprawna.
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { addPoints } from '../core/state.js';
import { el, button, shuffle } from '../core/assets.js';
import { play } from '../core/sfx.js';

function question({ q, a, why }) {
  const box = el('div', 'question');
  const answers = el('div', 'answers');
  const result = el('p', 'answer-why');
  const buttons = shuffle(a).map((text) => button(text, 'btn-ghost btn-small', () => {
    const good = text === a[0];
    buttons.forEach((b) => { b.disabled = true; });
    if (good) addPoints(CONFIG.QUIZ_POINTS, 'quiz');
    play(good ? 'good' : 'bad');
    result.textContent = `${good ? `${TEXTS.quiz.good} +${CONFIG.QUIZ_POINTS} ${TEXTS.quiz.points}` : `${TEXTS.quiz.bad} Poprawnie: ${a[0]}.`} ${why}`;
  }));
  answers.append(...buttons);
  box.append(el('strong', '', q), answers, result);
  return box;
}

export function quizCard() {
  const box = el('div', 'card quiz');
  box.append(el('h3', '', TEXTS.quiz.title), ...shuffle(TEXTS.quiz.questions).slice(0, TEXTS.quiz.count).map(question));
  return box;
}
