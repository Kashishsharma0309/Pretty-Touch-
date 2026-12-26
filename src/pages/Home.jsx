import { useState } from 'react';
import { calm, gsap, useMotion } from '../lib/motion.js';
import { useCatalog } from '../lib/catalog.js';
import { Cutout, Ribbon, Stand } from '../components/bits.jsx';
import CodeBar from '../components/CodeBar.jsx';
import PieceGrid, { Cats, useFilter } from '../components/PieceGrid.jsx';

/* The way into Explore: one real pair of heels on the velvet stand. */
function Invite() {
  const star = useCatalog().find(p => p.code === '5003'), [near, setNear] = useState(false);
  const root = useMotion(el => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '700px' }); io.observe(el);
    if (!calm) gsap.fromTo(el.querySelector('.orbit__in'), { rotationY: -42, y: -16 }, { rotationY: 16, y: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom 70%', scrub: .5 } });
    return () => io.disconnect();
  });
  return (
    <section className="invite" ref={root}>
      <div className="invite__words"><h2 className="big">See them turn</h2><p>Explore has the velvet stand, a full look for every plan, and filters for price and occasion.</p><Ribbon to="/explore" className="ribbon--big">Explore All</Ribbon></div>
      <div className="invite__show"><Stand /><div className="orbit"><div className="orbit__in"><i className="orbit__shade" />{near && <Cutout spec={star.cutout} alt={star.name} />}</div></div></div>
    </section>
  );
}

/* Straight to the products: heading, code search, categories, then every piece. */
export default function Home() {
  const all = useCatalog(), { cat } = useFilter();
  const list = all.filter(p => !cat || p.category === cat).sort((a, b) => +b.code - +a.code);
  return (
    <>
      <title>Pretty Touch | The Finishing Touch for Pretty Women</title>
      <section className="open">
        <h1><span className="hero__line"><i>The Finishing Touch</i></span> <span className="hero__line"><i>for Pretty Women</i></span></h1>
        <div className="open__side"><CodeBar /><Ribbon to="/explore" tone="pale">Explore All</Ribbon></div>
      </section>
      <section className="shop shop--home" aria-label="Products"><Cats /><p className="vh" aria-live="polite">{list.length} pieces</p><PieceGrid list={list} /></section>
      <Invite />
    </>
  );
}
