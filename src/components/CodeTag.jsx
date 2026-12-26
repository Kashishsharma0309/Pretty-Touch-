import { useEffect, useId, useRef, useState } from 'react';
import { rupees, useCatalog } from '../lib/catalog.js';
import { calm, gsap, useMotion } from '../lib/motion.js';
import { Ribbon, Photo } from './bits.jsx';

/* The big price tag. Type a code from a video and it turns over to show the piece. */
export default function CodeTag({ autoFocus = false, onOpen }) {
  const all = useCatalog(), id = useId();
  const [code, setCode] = useState('');
  const [found, setFound] = useState(null);
  const [turned, setTurned] = useState(false);
  const [miss, setMiss] = useState(false);
  const input = useRef(null), result = useRef(null);

  /* It hangs from a string, so it swings when the page moves and settles by itself. */
  const root = useMotion(el => {
    if (calm) return;
    const hang = el.querySelector('.bigtag__hang');
    let angle = 5, speed = 0, last = scrollY, seen = false;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; last = scrollY; if (seen) speed += .5; });
    io.observe(el);
    const tick = () => {
      if (!seen) return;
      const dy = scrollY - last; last = scrollY;
      speed += gsap.utils.clamp(-60, 60, dy) * .006 - angle * .012; speed *= .965; angle += speed;
      hang.style.transform = `rotate(${angle.toFixed(3)}deg)`;
    };
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); io.disconnect(); };
  });

  useEffect(() => { if (autoFocus) input.current.focus({ preventScroll: true }); }, []);

  function type(e) {
    const v = e.target.value.replace(/\D/g, '').slice(0, 4);
    setCode(v); setMiss(false);
    if (v.length < 4) return;
    const hit = all.find(p => p.code === v);
    if (hit) { setFound(hit); setTurned(true); setTimeout(() => result.current?.focus({ preventScroll: true }), 650); }
    else setMiss(true);
  }
  function again() { setTurned(false); setCode(''); setTimeout(() => input.current?.focus({ preventScroll: true }), 500); }

  return (
    <div className="bigtag" ref={root}>
      <div className="bigtag__hang">
        <svg className="bigtag__string" viewBox="0 0 60 150" aria-hidden="true"><path d="M30 0C22 50 24 90 28 132M30 0C40 46 38 96 32 132" /></svg>
        <div className={`bigtag__turn ${turned ? 'is-turned' : ''}`}>
          <div className={`bigtag__side ${miss ? 'is-miss' : ''}`} inert={turned}>
            <label htmlFor={id}>Code from the video</label>
            <input id={id} ref={input} value={code} onChange={type} inputMode="numeric" autoComplete="off" placeholder="5001" aria-describedby={id + 'm'} aria-invalid={miss} />
            <p id={id + 'm'} aria-live="polite">{miss ? 'No piece has that code. Check the video again.' : 'Four numbers, and it turns over.'}</p>
          </div>
          <div className="bigtag__side bigtag__side--back" inert={!turned} ref={result} tabIndex={-1} aria-live="polite">
            {found && <>
              <div className="bigtag__photo"><Photo photo={found.photo} alt={found.name} sizes="300px" eager /></div>
              <p className="bigtag__name">{found.name}<b>{rupees(found.price)}</b></p>
              <Ribbon to={`/piece/${found.code}`} onClick={onOpen}>See this piece</Ribbon>
              <button type="button" className="plain" onClick={again}>Try another code</button>
            </>}
          </div>
        </div>
      </div>
    </div>
  );
}
