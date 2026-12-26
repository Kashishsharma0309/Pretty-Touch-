import { useSyncExternalStore } from 'react';

/* The visitor's tray of saved pieces. It lives on their own device. */
const KEY = 'pretty-touch-tray';
const listeners = new Set();
let codes = read();

function read() {
  try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v.filter(c => typeof c === 'string') : []; } catch { return []; }
}
function write(next) {
  codes = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode: keep it for this visit */ }
  listeners.forEach(fn => fn());
}
const subscribe = fn => { listeners.add(fn); return () => listeners.delete(fn); };
addEventListener('storage', e => { if (e.key === KEY) { codes = read(); listeners.forEach(fn => fn()); } });

export const useTray = () => useSyncExternalStore(subscribe, () => codes);
export const toggleTray = code => write(codes.includes(code) ? codes.filter(c => c !== code) : [...codes, code]);
export const addToTray = list => write([...new Set([...codes, ...list])]);
export const clearTray = () => write([]);
