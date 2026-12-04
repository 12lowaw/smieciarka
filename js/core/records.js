// Tablica wyników w localStorage (działa na jednym komputerze)
import { CONFIG } from '../data/config.js';

export function loadRecords() {
  try {
    const list = JSON.parse(localStorage.getItem(CONFIG.RECORDS_KEY) || '[]');
    return Array.isArray(list) ? list.filter((r) => r && typeof r.nick === 'string') : [];
  } catch { return []; }
}

export const compareRecords = (a, b) => b.obieg - a.obieg || b.punkty - a.punkty;

export const topRecords = (list, classCode) =>
  list.filter((r) => !classCode || r.klasa === classCode).sort(compareRecords).slice(0, CONFIG.RECORDS_TOP);

export function saveRecord(entry) {
  const list = [...loadRecords(), entry];
  try { localStorage.setItem(CONFIG.RECORDS_KEY, JSON.stringify(list.sort(compareRecords).slice(0, 200))); } catch { /* tryb prywatny */ }
  return list;
}
