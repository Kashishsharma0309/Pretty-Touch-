import { liftOff } from './cutout-core.js';
import { sized } from './photos.js';

const done = new Map();
const waiting = new Map();
let worker, next = 0;

function viaWorker(url, options) {
  worker ??= Object.assign(new Worker(new URL('./cutout.worker.js', import.meta.url), { type: 'module' }), {
    onmessage({ data }) {
      const job = waiting.get(data.id); waiting.delete(data.id);
      data.error ? job.reject(new Error(data.error)) : job.resolve(data);
    }
  });
  return new Promise((resolve, reject) => { const id = next++; waiting.set(id, { resolve, reject }); worker.postMessage({ id, url, options }); });
}

async function onPage(url, options) {
  const img = new Image(); img.crossOrigin = 'anonymous'; img.src = url; await img.decode();
  const { canvas, pad } = liftOff(img, (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h }), options);
  const blob = await new Promise(r => canvas.toBlob(r));
  return { blob, w: canvas.width, h: canvas.height, pad };
}

/* Returns { url, w, h, pad } for a product with its background removed. Each photo is processed once. */
export function getCutout({ src, ready, ...options }) {
  if (ready) return Promise.resolve({ url: src, ...options });
  if (!done.has(src)) {
    const url = sized(src, 1100, 90);
    const run = typeof OffscreenCanvas === 'undefined' ? onPage(url, options) : viaWorker(url, options).catch(() => onPage(url, options));
    done.set(src, run.then(({ blob, ...rest }) => ({ url: URL.createObjectURL(blob), ...rest })));
  }
  return done.get(src);
}
