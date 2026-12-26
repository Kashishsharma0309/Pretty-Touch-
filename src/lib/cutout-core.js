/*
  Lifts a product off a plain studio background and trims the empty space around it.
  gain:  how solid the product becomes (low keeps soft shadows, high keeps pale metal opaque)
  floor: how much background noise to ignore
  fill:  close gaps up to this many pixels, for clear stones that match the background
*/
export function liftOff(bitmap, makeCanvas, { crop = [0, 0, 1, 1], gain = 5, floor = .05, fill = 0 } = {}) {
  const [cx, cy, cw, ch] = crop;
  const w = Math.round(bitmap.width * cw), h = Math.round(bitmap.height * ch);
  const canvas = makeCanvas(w, h);
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(bitmap, bitmap.width * cx, bitmap.height * cy, w, h, 0, 0, w, h);
  const data = ctx.getImageData(0, 0, w, h), a = data.data;

  const sample = (px, py) => {
    const s = [0, 0, 0];
    for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) { const k = ((py + j) * w + px + i) * 4; s[0] += a[k]; s[1] += a[k + 1]; s[2] += a[k + 2]; }
    return s.map(v => v / 144);
  };
  const tl = sample(0, 0), tr = sample(w - 12, 0), bl = sample(0, h - 12), br = sample(w - 12, h - 12);
  const bg = [0, 0, 0], alpha = new Float32Array(w * h), diff = new Float32Array(w * h), backs = new Uint8ClampedArray(w * h * 3);

  for (let j = 0; j < h; j++) {
    const v = j / h;
    for (let i = 0; i < w; i++) {
      const n = j * w + i, k = n * 4, t = i / w;
      let m = 0, hi = 0, lo = 9;
      for (let q = 0; q < 3; q++) {
        const b = bg[q] = (tl[q] * (1 - t) + tr[q] * t) * (1 - v) + (bl[q] * (1 - t) + br[q] * t) * v, p = a[k + q];
        const d = p < b ? (b - p) / b : (p - b) / Math.max(256 - b, 40), r = p / b;
        if (d > m) m = d;
        if (r > hi) hi = r;
        if (r < lo) lo = r;
        backs[n * 3 + q] = b;
      }
      diff[n] = m;
      /* A shadow only darkens the background; a product also colours it. Coloured pixels become solid, shadows stay soft. */
      const tint = m > floor + .07 ? (hi - lo - .15) * 8 : 0;
      alpha[n] = Math.min(1, Math.max(0, (m - floor) * gain, tint));
    }
  }

  if (fill) {
    let mask = Uint8Array.from(alpha, v => (v > .55 ? 1 : 0));
    mask = spread(spread(mask, w, h, 1, 0), w, h, 1 + fill, 1);
    mask = spread(mask, w, h, fill + 1, 0);
    /* Stones sparkle and plain background is flat, so only fill where neighbouring pixels differ. */
    for (let j = 3; j < h - 3; j++) for (let i = 3; i < w - 3; i++) {
      const n = j * w + i;
      if (!mask[n] || alpha[n] > .55) continue;
      let lo = 9, hi = 0, open = 0;
      for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) { const at = n + y * w + x; if (alpha[at] > .55) continue; open++; const d = diff[at]; if (d < lo) lo = d; if (d > hi) hi = d; }
      if (hi - lo > .13 || open < 9) mask[n] = 2;
    }
    for (let n = 0; n < mask.length; n++) if (mask[n] === 2) alpha[n] = 1;
  }

  let x0 = w, y0 = h, x1 = 0, y1 = 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const n = j * w + i, k = n * 4, al = alpha[n] * Math.min(1, Math.min(i, j, w - i, h - j) / 24);
    if (al > 0) for (let q = 0; q < 3; q++) a[k + q] = (a[k + q] - backs[n * 3 + q] * (1 - al)) / al;
    a[k + 3] = al * 255;
    if (al > .5) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (j < y0) y0 = j; if (j > y1) y1 = j; }
  }
  ctx.putImageData(data, 0, 0);

  /* Keep a margin for the soft shadow and fade it out, but report the size of the product itself. */
  const pad = 46, W = Math.max(1, x1 - x0), H = Math.max(1, y1 - y0);
  const out = makeCanvas(W + pad * 2, H + pad * 2), o = out.getContext('2d', { willReadFrequently: true }); /* stay off the graphics card, which is busy drawing the page */
  o.drawImage(canvas, pad - x0, pad - y0);
  o.globalCompositeOperation = 'destination-in';
  for (const [gx, gy, length] of [[1, 0, out.width], [0, 1, out.height]]) {
    const g = o.createLinearGradient(0, 0, gx * length, gy * length), e = pad / length;
    g.addColorStop(0, 'transparent'); g.addColorStop(e, '#000'); g.addColorStop(1 - e, '#000'); g.addColorStop(1, 'transparent');
    o.fillStyle = g; o.fillRect(0, 0, out.width, out.height);
  }
  return { canvas: out, pad: pad / W };
}

/* Grows (to = 1) or shrinks (to = 0) a mask by r pixels, one direction at a time. */
function spread(mask, w, h, r, to) {
  for (const [step, line, lines, next] of [[1, w, h, w], [w, h, w, 1]]) {
    const out = mask.slice();
    for (let l = 0; l < lines; l++) {
      let last = -1e9;
      for (let i = 0; i < line; i++) { const n = l * next + i * step; if (mask[n] === to) last = i; if (i - last <= r) out[n] = to; }
      last = 1e9;
      for (let i = line - 1; i >= 0; i--) { const n = l * next + i * step; if (mask[n] === to) last = i; if (last - i <= r) out[n] = to; }
    }
    mask = out;
  }
  return mask;
}
