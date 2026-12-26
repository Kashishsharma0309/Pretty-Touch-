import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCutout } from '../lib/cutout.js';
import { sized, srcSet } from '../lib/photos.js';

/* A real product with its studio background removed. */
export function Cutout({ spec, alt = '', className = '', onLoad }) {
  const [img, setImg] = useState(null);
  useEffect(() => {
    let live = true;
    getCutout(spec).then(r => live && setImg(r)).catch(() => live && onLoad?.());
    return () => { live = false; };
  }, [spec.src]);
  const p = (img?.pad ?? 0) * 100;
  return img ? <img style={{ width: `${100 + p * 2}%`, margin: `0 ${-p}% ${-p}%` }} className={`cutout ${className}`} src={img.url} width={img.w} height={img.h} alt={alt} draggable="false" onLoad={onLoad} /> : null;
}

export function Photo({ photo, alt, sizes = '50vw', eager, style }) {
  const [ok, setOk] = useState(false);
  const ref = useRef(null);
  useEffect(() => { if (ref.current?.complete) setOk(true); }, []);
  return <img ref={ref} className={`photo ${ok ? 'is-in' : ''}`} src={sized(photo.src, 720)} srcSet={srcSet(photo.src)} sizes={sizes} alt={alt}
    loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" draggable="false"
    onLoad={() => setOk(true)} style={{ objectPosition: photo.pos, ...style }} />;
}

/* Main button: a stitched satin ribbon with notched ends. Tones: rose for the main action, pale for a second one beside it. */
export function Ribbon({ to, href, tone = 'rose', className = '', children, ...rest }) {
  const cls = `ribbon ribbon--${tone} ${className}`, inner = <span>{children}</span>;
  if (to) return <Link className={cls} to={to} viewTransition {...rest}>{inner}</Link>;
  if (href) return <a className={cls} href={href} target="_blank" rel="noopener" {...rest}>{inner}</a>;
  return <button type="button" className={cls} {...rest}>{inner}</button>;
}

/* Quiet link that closes like a bracelet clasp: the bar slips through the ring. */
export function Clasp({ to, href, children, ...rest }) {
  const inner = <>{children}<i className="clasp__lock" aria-hidden="true"><b /></i></>;
  if (to) return <Link className="clasp" to={to} viewTransition {...rest}>{inner}</Link>;
  if (href) return <a className="clasp" href={href} {...rest}>{inner}</a>;
  return <button type="button" className="clasp" {...rest}>{inner}</button>;
}

export function Stand() {
  return (
    <svg className="stand" viewBox="0 0 700 330" aria-hidden="true">
      <defs>
        <linearGradient id="st-side" x1="0" x2="1"><stop offset="0" stopColor="#dd9fb3" /><stop offset=".2" stopColor="#fbdde6" /><stop offset=".48" stopColor="#f4c6d3" /><stop offset=".82" stopColor="#e2a5b8" /><stop offset="1" stopColor="#cf8ba1" /></linearGradient>
        <linearGradient id="st-down" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".1" /><stop offset=".45" stopColor="#b9708a" stopOpacity="0" /><stop offset="1" stopColor="#a85a77" stopOpacity=".42" /></linearGradient>
        <radialGradient id="st-top" cx=".42" cy=".36" r=".7"><stop offset="0" stopColor="#fff3f6" /><stop offset=".55" stopColor="#fbdde6" /><stop offset="1" stopColor="#eebccb" /></radialGradient>
        <linearGradient id="st-gold" x1="0" x2="1"><stop offset="0" stopColor="#8d5f20" /><stop offset=".25" stopColor="#f6dfae" /><stop offset=".5" stopColor="#c8923f" /><stop offset=".72" stopColor="#f2d596" /><stop offset="1" stopColor="#7e5218" /></linearGradient>
        <radialGradient id="st-sh"><stop offset="0" stopColor="#8a3557" stopOpacity=".34" /><stop offset=".6" stopColor="#8a3557" stopOpacity=".14" /><stop offset="1" stopColor="#8a3557" stopOpacity="0" /></radialGradient>
        <filter id="st-nap" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85 .7" numOctaves="3" seed="4" /><feColorMatrix values="0 0 0 0 .32  0 0 0 0 .06  0 0 0 0 .17  .9 0 0 0 -.33" /></filter>
        <clipPath id="st-body"><path d="M12 92C12 46 163 12 350 12S688 46 688 92V240C688 286 537 322 350 322S12 286 12 240Z" /></clipPath>
      </defs>
      <ellipse cx="356" cy="274" rx="400" ry="84" fill="url(#st-sh)" />
      <g clipPath="url(#st-body)">
        <rect width="700" height="330" fill="url(#st-side)" /><rect y="90" width="700" height="240" fill="url(#st-down)" />
        <ellipse cx="350" cy="90" rx="338" ry="78" fill="url(#st-top)" />
        <rect width="700" height="330" filter="url(#st-nap)" opacity=".14" />
        <path d="M12 98C12 144 163 178 350 178S688 144 688 98" fill="none" stroke="url(#st-gold)" strokeWidth="5" />
        <path d="M12 102C12 148 163 182 350 182S688 148 688 102" fill="none" stroke="#a85a77" strokeOpacity=".45" strokeWidth="2" />
      </g>
    </svg>
  );
}

export const HeartIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S3.500 15 3.500 9A4.600 4.600 0 0 1 12 6.500 4.600 4.600 0 0 1 20.500 9C20.500 15 12 20 12 20Z" /></svg>;
