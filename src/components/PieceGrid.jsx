import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CATEGORIES } from '../lib/catalog.js';
import { calm, gsap, ScrollTrigger } from '../lib/motion.js';
import PieceCard from './PieceCard.jsx';

/* The chosen category and filters live in the address, so a filtered page can be shared. */
export function useFilter() {
  const [params, setParams] = useSearchParams(), cat = params.get('category');
  const set = (key, value) => setParams(p => { value ? p.set(key, value) : p.delete(key); p.delete('find'); return p; }, { replace: true, preventScrollReset: true });
  return { params, set, cat: CATEGORIES.includes(cat) ? cat : null };
}

export function Cats() {
  const { cat, set } = useFilter();
  return (
    <div className="cats" role="group" aria-label="Category">
      {[null, ...CATEGORIES].map(c => <button type="button" key={c ?? 'all'} aria-pressed={cat === c} onClick={() => set('category', c)}>{c ?? 'All'}</button>)}
    </div>
  );
}

/* Cards rise into place: the first rows at once, the rest as you reach them. */
export default function PieceGrid({ list }) {
  const grid = useRef(null), first = useRef(true), key = list.map(p => p.code).join();
  useEffect(() => {
    if (!first.current) ScrollTrigger.refresh();
    first.current = false;
    if (calm) return;
    const cards = [...grid.current.children], rise = c => gsap.fromTo(c, { y: 46, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'power3.out', stagger: .045, clearProps: 'transform,opacity' });
    const ctx = gsap.context(() => {
      rise(cards.slice(0, 10));
      const later = cards.slice(10);
      if (later.length) { gsap.set(later, { opacity: 0 }); ScrollTrigger.batch(later, { start: 'top 96%', once: true, onEnter: rise }); }
    });
    return () => ctx.revert();
  }, [key]);
  return <div className="grid" ref={grid}>{list.map((p, i) => <PieceCard key={p.code} piece={p} eager={i < 5} />)}</div>;
}
