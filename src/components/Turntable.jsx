import { useEffect } from 'react';
import { calm, clamp, gsap, lenis, mix, mouse, ScrollTrigger, smooth, useMotion } from '../lib/motion.js';
import { useCatalog } from '../lib/catalog.js';
import { getCutout } from '../lib/cutout.js';
import { holdFor } from '../lib/ready.js';
import { SCENES } from '../data/scenes.js';
import { Cutout, Ribbon, Stand } from './bits.jsx';

const N = SCENES.length, INTRO = .15;
const phone = matchMedia('(max-width: 760px), (max-width: 1100px) and (orientation: portrait)');

export const goTo = id => { const el = document.getElementById(id); if (!el) return; lenis ? lenis.scrollTo(el, { duration: 1.6 }) : el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); };

/* One velvet stand, six real product photos. Scrolling turns it. */
export default function Turntable() {
  const all = useCatalog();
  const find = c => all.find(p => p.code === c);

  const root = useMotion(el => {
    const q = s => [...el.querySelectorAll(s)];
    const lines = q('.hero__line'), under = q('.hero__under')[0], stage = q('.stage')[0], orbit = q('.orbit'), words = q('.scene__word'), notes = q('.scene__note'), dots = q('.dots button'), rail = q('.dots')[0], pin = q('.turn__pin')[0], tints = SCENES.slice(1).map((s, i) => gsap.utils.interpolate(SCENES[i].tint, s.tint));
    let active = -1;

    function render(p) {
      const wide = !phone.matches, vw = innerWidth / 100;
      const t = smooth(p / INTRO), k = clamp((p - INTRO) / (1 - INTRO)) * (N - 1);
      const base = Math.min(Math.floor(k), N - 2), turn = base + smooth((k - base - .22) / .56);

      lines.forEach(l => { l.style.transform = `translate3d(${-t * 34 * vw}px,0,0)`; l.style.opacity = 1 - t * 1.9; });
      under.style.opacity = 1 - t * 2; under.style.visibility = t > .5 ? 'hidden' : 'visible';
      stage.style.transform = wide ? `translate3d(${mix(23.5, 0, t) * vw}px,0,0) scale(${mix(1, 1.06, t)})` : 'none';

      const w = stage.offsetWidth;
      orbit.forEach((it, i) => {
        const a = (i - turn) / N * Math.PI * 2, x = Math.sin(a), z = Math.cos(a), near = (z + 1) / 2;
        const s = wide ? mix(.26, 1, near ** 3) : mix(.1, 1, near ** 5), here = (i === 0 ? 1 : t) * smooth((near - .5) / .2); /* only the front three show, so none of them touch */
        it.style.transform = `translate3d(${x * w * (wide ? .92 : .47)}px,${-(wide ? (1 - near) * .78 : (1 - near) ** .6 * .95) * w}px,0) scale(${s})`;
        it.style.opacity = here; it.style.zIndex = Math.round(near * 10);
      });
      words.forEach((wd, i) => { const d = i - turn; wd.style.transform = `translate3d(${d * 46}%,0,0)`; wd.style.opacity = smooth((t - .5) / .5) * clamp(1 - Math.abs(d) * 2.6); });
      notes.forEach((n, i) => { const d = Math.abs(i - turn); n.style.opacity = smooth((t - .6) / .4) * clamp(1 - d * 3.2); n.style.transform = `translate3d(0,${(i - turn) * 46}px,0)`; });

      rail.style.opacity = t; rail.style.visibility = t < .1 ? 'hidden' : 'visible';
      pin.style.setProperty('--tint', tints[base](turn - base)); /* a faint wash behind the stand, a different one for each category */

      const now = t < .6 ? -1 : Math.round(turn);
      if (now !== active) { active = now; notes.forEach((n, i) => { n.inert = i !== now; }); dots.forEach((d, i) => d.toggleAttribute('data-on', i === now)); }
    }

    const state = { p: 0 };
    gsap.to(state, { p: 1, ease: 'none', onUpdate: () => render(state.p), scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: calm ? true : .55 } });
    render(0);
    const redraw = () => render(state.p);
    ScrollTrigger.addEventListener('refresh', redraw);

    dots.forEach((d, i) => d.addEventListener('click', () => {
      const r = el.getBoundingClientRect(), p = INTRO + (1 - INTRO) * i / (N - 1);
      window.scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * Math.min(p + .004, 1), behavior: calm ? 'auto' : 'smooth' });
    }));

    let still = () => {};
    if (mouse && !calm) {
      const to = { duration: .9, ease: 'power3' }, tilt = q('.stage__tilt')[0], rx = gsap.quickTo(tilt, 'rotationX', to), ry = gsap.quickTo(tilt, 'rotationY', to);
      const move = e => { ry((e.clientX / innerWidth - .5) * 15); rx((e.clientY / innerHeight - .5) * -7); };
      el.addEventListener('pointermove', move); still = () => el.removeEventListener('pointermove', move);
    }
    return () => { still(); ScrollTrigger.removeEventListener('refresh', redraw); };
  });

  useEffect(() => { holdFor(getCutout(find(SCENES[0].code).cutout).then(r => { const i = new Image(); i.src = r.url; return i.decode(); })); }, []);

  return (
    <section className="turn" ref={root}>
      <div className="turn__pin">
        <h1 className="hero"><span className="hero__line"><i>Explore</i></span> <span className="hero__line"><i>all of it</i></span></h1>
        <div className="hero__under"><p>Six counters on one velvet stand. Scroll and it turns.</p><Ribbon onClick={() => goTo('pieces')} tone="pale">Skip to all {all.length} pieces</Ribbon></div>
        <div className="scene__words" aria-hidden="true">{SCENES.map(s => <span className="scene__word" key={s.cat}>{s.cat}</span>)}</div>
        <div className="stage"><div className="stage__tilt">
          <Stand />
          {SCENES.map(s => <div className="orbit" key={s.cat}><div className="orbit__in" style={{ width: `${s.size * 100}%` }}><i className="orbit__shade" /><Cutout spec={find(s.code).cutout} alt={find(s.code).name} /></div></div>)}
        </div></div>
        <div className="scene__notes">{SCENES.map(s => <div className="scene__note" key={s.cat} inert><h2 className="vh">{s.cat}</h2><p>{s.line}</p><Ribbon to={`/shop?category=${s.cat}`} tone="pale">See {s.cat.toLowerCase()}</Ribbon></div>)}</div>
        <div className="dots not-phone">{SCENES.map(s => <button type="button" key={s.cat} aria-label={`Turn to ${s.cat}`}><i /><span>{s.cat}</span></button>)}</div>
      </div>
    </section>
  );
}
