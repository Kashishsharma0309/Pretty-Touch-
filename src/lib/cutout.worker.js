import { liftOff } from './cutout-core.js';

self.onmessage = async ({ data: { id, url, options } }) => {
  try {
    const res = await fetch(url, { mode: 'cors' });
    if (!res.ok) throw new Error('Photo did not load: ' + res.status);
    const bitmap = await createImageBitmap(await res.blob());
    const { canvas, pad } = liftOff(bitmap, (w, h) => new OffscreenCanvas(w, h), options);
    const blob = await canvas.convertToBlob({ type: 'image/webp', quality: .92 });
    self.postMessage({ id, blob, w: canvas.width, h: canvas.height, pad });
  } catch (err) {
    self.postMessage({ id, error: String(err) });
  }
};
