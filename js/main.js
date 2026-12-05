// Start aplikacji: rejestracja scen, UI, zegar, skalowanie
import { registerScene, showScreen, isOverlayOpen } from './core/scenes.js';
import { emit, on } from './core/events.js';
import { state } from './core/state.js';
import { clock, finishDay } from './core/flow.js';
import { runMockIfRequested } from './core/mock.js';
import { runDemoIfRequested } from './core/demo.js';
import { CONFIG } from './data/config.js';
import start from './scenes/start.js';
import miasto from './scenes/miasto.js';
import smietnik from './scenes/smietnik.js';
import sortownia from './scenes/sortownia.js';
import koniecDnia from './scenes/koniecDnia.js';
import final from './scenes/final.js';
import transport from './scenes/transport.js';
import fabryka from './scenes/fabryka.js';
import { initHud } from './ui/hud.js';
import { initDialog } from './ui/dialog.js';
import { initSound } from './ui/sound.js';

const TICK_MS = 100;
const DEMO_BAR = 118;       // miejsce na pasek demo pod grą

function fitStage() {
  const stage = document.getElementById('stage');
  const bar = CONFIG.DEMO ? DEMO_BAR : 0;
  const scale = Math.min(innerWidth / stage.offsetWidth, (innerHeight - bar) / stage.offsetHeight);
  stage.style.transform = `translate(-50%, calc(-50% - ${bar / 2}px)) scale(${scale})`;
}

[start, miasto, smietnik, sortownia, transport, fabryka, koniecDnia, final].forEach(registerScene);
initHud();
initDialog();
initSound();
fitStage();
addEventListener('resize', fitStage);

on('game:pause', () => { clock.paused = true; });
on('game:resume', () => { clock.paused = false; });

setInterval(() => {
  if (!clock.running || clock.paused || isOverlayOpen() || CONFIG.DEMO) return;   // w demo czas stoi
  const dt = TICK_MS / 1000;
  state.timeLeft = Math.max(0, state.timeLeft - dt);
  emit('tick', { dt });
  if (state.timeLeft <= 0.001) finishDay();
}, TICK_MS);

if (!runDemoIfRequested() && !runMockIfRequested()) showScreen('start');
