import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { goesWith, rupees, useCatalog } from '../lib/catalog.js';
import { calm } from '../lib/motion.js';
import { Cutout, Ribbon, Photo, Stand } from '../components/bits.jsx';
import PieceCard, { KeepButton } from '../components/PieceCard.jsx';
import NotFound from './NotFound.jsx';

/* The real product on the velvet stand. Drag it to look from the side. */
function OnStand({ piece }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; let from = null, a = 0, v = 0, raf;
    const loop = () => { if (from === null) { v += -a * .02; v *= .9; a += v; } el.style.setProperty('--turn', `${a.toFixed(2)}deg`); raf = requestAnimationFrame(loop); };
    const down = e => { from = e.clientX - a * 4; el.setPointerCapture(e.pointerId); };
    const move = e => { if (from !== null) { a = Math.max(-46, Math.min(46, (e.clientX - from) / 4)); v = 0; } };
    const up = () => { from = null; };
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    if (!calm) loop();
    return () => { cancelAnimationFrame(raf); };
  }, []);
  return <div className="onstand" ref={ref}><div className="onstand__set"><Stand /><div className="onstand__piece"><i className="orbit__shade" /><Cutout spec={piece.cutout} alt={`${piece.name} on a velvet stand`} /></div></div></div>;
}

export default function PiecePage() {
  const { code } = useParams(), all = useCatalog();
  const piece = all.find(p => p.code === code);
  return piece ? <Piece key={code} piece={piece} all={all} /> : <NotFound />;
}

function Piece({ piece, all }) {
  const [view, setView] = useState('photo'), [said, setSaid] = useState('');

  async function share() {
    const data = { title: piece.name, text: `${piece.name}, code ${piece.code}`, url: location.href };
    try { if (navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(location.href); setSaid('Link copied'); } }
    catch (err) { if (err.name !== 'AbortError') setSaid('Copy the link from the address bar'); }
  }

  return (
    <>
      <title>{`${piece.name} | Pretty Touch`}</title>
      <article className="piece">
        <div className="piece__show">
          <div className="piece__edge" style={{ viewTransitionName: 'piece-photo' }}><div className="piece__face">
            {view === 'stand' ? <OnStand piece={piece} /> : <Photo photo={piece.photo} alt={piece.name} sizes="(max-width: 900px) 100vw, 55vw" eager />}
          </div></div>
          {piece.cutout && <div className="flip" role="group" aria-label="How to see it"><button type="button" aria-pressed={view === 'photo'} onClick={() => setView('photo')}>Photo</button><button type="button" aria-pressed={view === 'stand'} onClick={() => setView('stand')}>On the stand</button></div>}
        </div>
        <div className="piece__words">
          <span className="tag" aria-label={`Video code ${piece.code}`}>{piece.code}</span>
          <h1>{piece.name}</h1>
          <p className="piece__price">{rupees(piece.price)} <small>about, check the store</small></p>
          <p className="piece__note">{piece.note}</p>
          <dl><div><dt>Good for</dt><dd>{piece.occasions.join(', ')}</dd></div><div><dt>Sold by</dt><dd>{piece.storeName ?? 'Store to be added'}</dd></div></dl>
          <div className="piece__do">
            {piece.storeUrl ? <Ribbon href={piece.storeUrl} rel="sponsored noopener">Buy from store</Ribbon> : <p className="soon">Store link coming soon</p>}
            <KeepButton piece={piece} label />
            <button type="button" className="plain" onClick={share}>Share</button>
            <span aria-live="polite">{said}</span>
          </div>
          <p className="piece__small">You buy from the store, and they handle delivery and returns. We may earn a small commission.</p>
        </div>
      </article>
      <section className="with"><h2 className="big">Goes with</h2><div className="grid grid--rail">{goesWith(piece, all).map(p => <PieceCard key={p.code} piece={p} morph={false} />)}</div></section>
    </>
  );
}
