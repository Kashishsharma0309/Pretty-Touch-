const resizable = src => src.startsWith('https://images.unsplash.com/');

export const sized = (src, w, q = 76) => (resizable(src) ? `${src}?w=${w}&q=${q}&auto=format&fit=max` : src);

export const srcSet = src => (resizable(src) ? [320, 480, 720, 1000, 1400].map(w => `${sized(src, w)} ${w}w`).join(', ') : undefined);

export const unsplash = id => `https://images.unsplash.com/photo-${id}`;
