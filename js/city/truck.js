// Śmieciarka: wybierz cel → jedź → opróżnij → (czasem objazd)
import { CONFIG } from '../data/config.js';
import { state } from '../core/state.js';
import { emit } from '../core/events.js';
import { rand, pick, pickWeighted } from '../core/assets.js';
import { bfs, intersections, isIntersection, roadTiles, same } from './grid.js';

export function chooseBin(bins, now, lastId) {
  const eligible = bins.filter((b) =>
    b.items.length > 0 && b.id !== lastId && now - b.filledAt >= CONFIG.TRUCK_IGNORE_FRESH_SECONDS);
  return eligible.length ? pickWeighted(eligible, (b) => 1 + b.items.length) : null;
}

export function createTruck({ vehicle, bins, blocked, onArrive, onStep }) {
  const days = CONFIG.TRUCK_TILE_SECONDS_BY_DAY;
  const tileSeconds = () => days[Math.min(state.day, days.length) - 1];
  const truck = { target: null, path: [], wait: 0, elapsed: 0, lastId: null };

  function route(goal) {
    const direct = bfs(vehicle.pos, goal, blocked);
    if (!direct || Math.random() >= CONFIG.TRUCK_DETOUR_CHANCE) return direct || [];
    const corners = intersections(blocked).filter((p) => !same(p, vehicle.pos));
    if (!corners.length) return direct;
    const via = pick(corners);
    const first = bfs(vehicle.pos, via, blocked);
    const second = bfs(via, goal, blocked);
    return first && second ? [...first, ...second] : direct;
  }

  function choose(now) {
    const bin = chooseBin(bins, now, truck.lastId);
    truck.target = bin;
    truck.path = bin ? route(bin) : bfs(vehicle.pos, pick(roadTiles(blocked)), blocked) || [];
    if (bin) emit('truck:target', { binId: bin.id, eta: truck.eta() });
  }

  function arrive(now) {
    const bin = truck.target;
    truck.target = null;
    if (!bin) return;
    truck.lastId = bin.id;
    truck.wait = rand(...CONFIG.TRUCK_EMPTY_SECONDS);
    onArrive(bin, truck.wait, now);
  }

  truck.eta = () => Math.max(0, truck.path.length * tileSeconds() - truck.elapsed) + truck.wait;

  truck.update = (dt, now) => {
    if (truck.wait > 0) { truck.wait = Math.max(0, truck.wait - dt); return; }
    truck.elapsed += dt;
    if (truck.elapsed < tileSeconds()) return;
    truck.elapsed = 0;
    if (!truck.path.length) {
      choose(now);
      if (truck.target && !truck.path.length) arrive(now);
      return;
    }
    onStep(vehicle.pos);
    vehicle.moveTo(truck.path.shift(), tileSeconds());
    if (!truck.path.length) arrive(now);
    else if (isIntersection(vehicle.pos, blocked) && Math.random() < CONFIG.TRUCK_CROSSING_CHANCE) {
      truck.wait = CONFIG.TRUCK_CROSSING_SECONDS;
    }
  };

  return truck;
}
