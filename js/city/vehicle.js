// Pojazd nad siatką: pozycja i obrót w jednym transform
import { el, asset } from '../core/assets.js';
import { TILE } from './mapView.js';

const SPRITE_VIEW = 'top';                       // widok grafik z assets/img/city
const HEADING = { right: 0, down: 90, left: 180, up: -90 };

export function createVehicle(id, emoji, label, start) {
  const node = el('div', `vehicle vehicle-${id}`);
  const body = el('div', 'vehicle-body');
  const picture = asset('city', id, emoji, label);
  body.append(picture);
  node.append(el('div', 'vehicle-shadow'), body);
  const vehicle = { node, pos: { x: start.x, y: start.y }, dir: 'right', angle: 0 };

  // emoji zastępcze to widok z boku (przodem w lewo) – zamiast obrotu odbicie i lekki przechył
  const orientation = () => {
    if (SPRITE_VIEW === 'top' && !picture.classList.contains('is-emoji')) return `rotate(${vehicle.angle}deg)`;
    if (vehicle.dir === 'right') vehicle.flip = -1;
    if (vehicle.dir === 'left') vehicle.flip = 1;
    const tilt = { up: 10, down: -10 }[vehicle.dir] || 0;
    return `scaleX(${vehicle.flip ?? -1}) rotate(${tilt}deg)`;
  };

  const apply = () => {
    node.style.transform = `translate(${vehicle.pos.x * TILE}px, ${vehicle.pos.y * TILE}px)`;
    body.style.transform = orientation();
  };

  vehicle.moveTo = (next, seconds) => {
    const dx = next.x - vehicle.pos.x;
    const dy = next.y - vehicle.pos.y;
    vehicle.dir = dx > 0 ? 'right' : dx < 0 ? 'left' : dy > 0 ? 'down' : 'up';
    // obrót zawsze najkrótszą drogą
    vehicle.angle += ((HEADING[vehicle.dir] - vehicle.angle) % 360 + 540) % 360 - 180;
    vehicle.pos = { x: next.x, y: next.y };
    node.style.transitionDuration = `${seconds}s`;
    apply();
  };

  picture.addEventListener('sprite:fallback', apply);
  apply();
  return vehicle;
}
