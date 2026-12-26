import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES, OCCASIONS, rupees, useCatalog } from '../lib/catalog.js';
import { calm, gsap, useMotion } from '../lib/motion.js';
import { unsplash } from '../lib/photos.js';
import { addToTray, useTray } from '../lib/tray.js';
import { Clasp, Ribbon, Photo } from '../components/bits.jsx';
import CodeTag from '../components/CodeTag.jsx';
import Pieces from '../components/Pieces.jsx';
import Turntable from '../components/Turntable.jsx';

/* A full look for one plan: at most one piece from each category. */
const lookFor = (day, all) => ['Jewellery', 'Hair', 'Heels', 'Shoes', 'Bags', 'Extras']
  .map(c => all.find(p => p.category === c && p.occasions.includes(day))).filter(Boolean)
  .filter((p, _, list) => p.category !== 'Shoes' || !list.some(x => x.category === 'Heels')).slice(0, 4);

function Look() {
  const all = useCatalog(), tray = useTray(), view = useRef(null);
  const plans = OCCASIONS.filter(o => lookFor(o, all).length > 2);
  const [day, setDay] = useState(plans.includes('Wedding') ? 'Wedding' : plans[0]);
  const list = day ? lookFor(day, all) : [], total = list.reduce((n, p) => n + p.price, 0), kept = list.every(p => tray.includes(p.code));
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (calm) return;
    const t = gsap.from(view.current.querySelectorAll('.tray__piece, .tray__name'), { yPercent: -60, rotationX: 40, opacity: 0, duration: .7, ease: 'back.out(1.2)', stagger: .05, clearProps: 'all' });
    return () => t.revert();
  }, [day]);
  const root = useMotion(el => {
    if (calm) return;
    gsap.fromTo(el.querySelector('.tray'), { rotationX: 40, y: 70 }, { rotationX: 0, y: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'top 15%', scrub: .5 } });
  });
  if (!list.length) return null;
  return (
    <section className="look" ref={root}>
      <div className="look__words">
        <h2 className="big">What’s the plan?</h2>
        <div className="look__plans" role="group" aria-label="Plan">{plans.map(o => <button type="button" key={o} aria-pressed={o === day} onClick={() => setDay(o)}>{o}</button>)}</div>
      </div>
      <div className="look__view">
        <div className="tray tray--look" ref={view}>{list.map(p => <Link className="tray__well" to={`/piece/${p.code}`} viewTransition key={p.code}><div className="tray__piece"><Photo photo={p.photo} alt="" sizes="(max-width: 760px) 45vw, 26vw" /></div><p className="tray__name"><span>{p.name}</span><b>{rupees(p.price)}</b></p></Link>)}</div>
        <div className="look__sum"><p aria-live="polite">The whole look, about <b>{rupees(total)}</b></p>{kept ? <Clasp to="/tray">It's on your tray</Clasp> : <Ribbon onClick={() => addToTray(list.map(p => p.code))}>Put it on my tray</Ribbon>}</div>
      </div>
    </section>
  );
}

const STOPS = [
  { cat: 'Hair', head: 'Start with the hair', text: 'One pearl band and the ponytail stops looking like an accident.', id: '1767442989822-1f8efcfefc15', pos: '50% 52%', alt: 'Long hair tied back with a double pearl band' },
  { cat: 'Jewellery', head: 'Then the ears', text: 'Big earrings mean you can skip the necklace. That is the rule.', id: '1763578590148-fbac0711f3b2', pos: '60% 40%', alt: 'A woman putting on a large silver earring' },
  { cat: 'Jewellery', head: 'Something for the hands', text: 'They are in every photo you take. Give them a ring or a row of pearls.', id: '1772443324204-a80ed8ed71a8', pos: '50% 70%', alt: 'A hand resting beside a string of pearls' },
  { cat: 'Heels', head: 'And last, the heels', text: 'Put them on at the door. Never before.', id: '1573100925118-870b8efc799d', pos: '50% 55%', alt: 'Shiny pink stiletto heels held up in the air' }
];

function HairToHeels() {
  const root = useMotion(el => {
    if (calm) return;
    el.querySelectorAll('.stop').forEach(stop => {
      gsap.fromTo(stop.querySelector('.stop__cut'), { '--open': 0 }, { '--open': 1, ease: 'power2.out', scrollTrigger: { trigger: stop, start: 'top 88%', end: 'top 34%', scrub: .5 } });
      gsap.fromTo(stop.querySelector('.photo'), { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: stop, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.from(stop.querySelector('.stop__words'), { y: 60, autoAlpha: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: stop, start: 'top 58%' } });
    });
  });
  return (
    <section className="thread" ref={root}>
      <h2 className="big">From hair to heels</h2>
      <div className="thread__stops">{STOPS.map(s => (
        <div className="stop" key={s.head}>
          <Link className="stop__cut" to={`/shop?category=${s.cat}`} viewTransition tabIndex={-1} aria-hidden="true"><Photo photo={{ src: unsplash(s.id), pos: s.pos }} alt={s.alt} sizes="(max-width: 760px) 80vw, 40vw" /></Link>
          <div className="stop__words"><h3>{s.head}</h3><p>{s.text}</p><Clasp to={`/shop?category=${s.cat}`}>See {s.cat.toLowerCase()}</Clasp></div>
        </div>
      ))}</div>
    </section>
  );
}

export default function Explore() {
  const all = useCatalog();
  return (
    <>
      <title>Explore All | Pretty Touch</title>
      <Turntable />
      <Look />
      <HairToHeels />
      <section className="every" id="pieces"><h2 className="big">All {all.length} pieces</h2><Pieces /></section>
      <section className="reel"><div className="reel__words"><h2 className="big">Saw it in our video?</h2><p>Every piece we show has a number. Type it on the tag and we'll take you to it.</p></div><CodeTag /></section>
    </>
  );
}
