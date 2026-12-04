// Ekrany (#screen) i okna (#overlay)
import { emit } from './events.js';

const registry = new Map();
let screen = null;
let overlay = null;

const $ = (sel) => document.querySelector(sel);

export function registerScene(scene) { registry.set(scene.id, scene); }

function mountInto(host, scene, params) {
  const root = document.createElement('div');
  root.className = `scene scene-${scene.id}`;
  host.replaceChildren(root);
  scene.mount(root, params);
}

export function showScreen(id, params = {}) {
  screen?.unmount();
  screen = registry.get(id);
  $('#stage').dataset.screen = id;
  emit('screen:changed', { id });
  mountInto($('#screen'), screen, params);
}

export function openOverlay(id, params = {}) {
  if (overlay) return false;
  overlay = registry.get(id);
  $('#stage').classList.add('overlay-open');
  emit('game:pause');
  mountInto($('#overlay'), overlay, params);
  return true;
}

export function closeOverlay(result) {
  if (!overlay) return;
  const { id } = overlay;
  overlay.unmount();
  overlay = null;
  $('#overlay').replaceChildren();
  $('#stage').classList.remove('overlay-open');
  emit('overlay:closed', { id, result });
  if (!overlay) emit('game:resume');
}

export const isOverlayOpen = () => overlay !== null;
