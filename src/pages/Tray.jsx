import { useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { rupees, useCatalog } from '../lib/catalog.js';
import { addToTray, clearTray, toggleTray, useTray } from '../lib/tray.js';
import { calm, gsap } from '../lib/motion.js';
import { Clasp, Ribbon, Photo } from '../components/bits.jsx';

export default function Tray() {
  const all = useCatalog(), mine = useTray(), [params, setParams] = useSearchParams();
  const sent = params.get('pieces')?.split(',') ?? null;
  const codes = sent ?? mine;
  const list = codes.map(c => all.find(p => p.code === c)).filter(Boolean);
  const wells = Math.max(6, Math.ceil(list.length / 3) * 3);
  const total = list.reduce((n, p) => n + p.price, 0);
  const el = useRef(null);

  useEffect(() => {
    if (calm) return;
    const ctx = gsap.context(() => {
      gsap.from('.tray', { rotationX: 38, y: 70, opacity: 0, duration: 1.1, ease: 'power3.out' });
      if (el.current.querySelector('.tray__piece')) gsap.from('.tray__piece', { yPercent: -90, rotation: i => (i % 2 ? 12 : -12), opacity: 0, duration: .8, ease: 'back.out(1.3)', stagger: .09, delay: .35, clearProps: 'all' });
    }, el);
    return () => ctx.revert();
  }, []);

  const link = `${location.origin}/tray?pieces=${list.map(p => p.code).join(',')}`;
  const message = encodeURIComponent(`Tell me the truth, do these go together?\n${link}`);

  return (
    <>
      <title>{sent ? 'A tray for you | Pretty Touch' : 'Your tray | Pretty Touch'}</title>
      <section className="traypage" ref={el}>
        <div className="traypage__head">
          <h1 className="big">{sent ? 'A friend laid this out' : 'Your tray'}</h1>
          <p>{sent ? 'Tell them what you think, or keep the pieces you like.' : list.length ? 'Everything you are thinking about, side by side.' : 'It is empty for now. Tap the heart on any piece and it lands here.'}</p>
        </div>
        <div className="traypage__view"><div className="tray">
          {Array.from({ length: wells }, (_, i) => list[i]).map((p, i) => (
            <div className="tray__well" key={p?.code ?? 'w' + i}>
              {p ? <>
                <Link className="tray__piece" to={`/piece/${p.code}`} viewTransition><Photo photo={p.photo} alt={p.name} sizes="(max-width: 760px) 50vw, 30vw" /></Link>
                <p className="tray__name"><span>{p.name}</span><b>{rupees(p.price)}</b>{!sent && <button type="button" className="tray__off" onClick={() => toggleTray(p.code)} aria-label={`Take off ${p.name}`}>×</button>}</p>
              </> : !sent && <Link className="tray__empty" to="/explore" viewTransition>Add a piece</Link>}
            </div>
          ))}
        </div></div>
        {list.length > 0 && <div className="traypage__sum">
          <p>{list.length} {list.length === 1 ? 'piece' : 'pieces'}, about <b>{rupees(total)}</b></p>
          {sent
            ? <Ribbon onClick={() => { addToTray(list.map(p => p.code)); setParams({}, { replace: true }); }}>Keep these on my tray</Ribbon>
            : <><Ribbon href={`https://wa.me/?text=${message}`}>Ask a friend on WhatsApp</Ribbon><Clasp onClick={clearTray}>Clear the tray</Clasp></>}
        </div>}
      </section>
    </>
  );
}
