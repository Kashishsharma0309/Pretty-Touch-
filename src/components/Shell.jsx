import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, ScrollRestoration, useLocation, useNavigate } from 'react-router-dom';
import { CATEGORIES, useCatalog } from '../lib/catalog.js';
import { liftLoader, settled } from '../lib/ready.js';
import { useTray } from '../lib/tray.js';
import { calm, lenis, ScrollTrigger } from '../lib/motion.js';
import { Clasp, HeartIcon } from './bits.jsx';
import CodeTag from './CodeTag.jsx';
import Name from './Name.jsx';

const icons = {
  home: 'M4 11.500 12 4.500l8 7M6.500 10v9.500h11V10', shop: 'M4.500 4.500h6v6h-6ZM13.500 4.500h6v6h-6ZM4.500 13.500h6v6h-6ZM13.500 13.500h6v6h-6Z',
  about: 'M12 20.500c-5-3-8-6.500-8-11C8 9.500 11 11 12 14.500 13 11 16 9.500 20 9.500c0 4.500-3 8-8 11ZM12 11C10 8 10.500 5.500 12 3.500 13.500 5.500 14 8 12 11Z',
  search: 'M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13ZM15.500 15.500 20 20', back: 'M14.500 5 7.500 12l7 7', tag: 'M4 12.500V5.500A1.500 1.500 0 0 1 5.500 4h7l7.500 7.500-8.500 8.500ZM8.500 8.500v.1'
};
const Icon = ({ name }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]} /></svg>;

function Header({ openCode }) {
  const tray = useTray(), { pathname, search } = useLocation(), go = useNavigate();
  const [tucked, setTucked] = useState(false);
  useEffect(() => {
    let last = scrollY, wait = false;
    const on = () => { if (wait) return; wait = true; requestAnimationFrame(() => { const y = scrollY; if (Math.abs(y - last) > 6) { setTucked(y > 140 && y > last); last = y; } wait = false; }); };
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  const cat = pathname === '/shop' ? new URLSearchParams(search).get('category') : null;
  const deep = pathname.startsWith('/piece');

  return (
    <header className={`head ${tucked ? 'is-tucked' : ''}`}>
      <div className="head__band">
        <div className="head__left">
          {deep && <button type="button" className="round only-phone" onClick={() => (history.state?.idx > 0 ? go(-1) : go('/explore', { viewTransition: true }))} aria-label="Back"><Icon name="back" /></button>}
          <button type="button" className="pill not-phone" onClick={openCode}><Icon name="tag" />Find a code</button>
        </div>
        <Link className="head__name" to="/" viewTransition><Name /></Link>
        <div className="head__right">
          <Link className="round" to="/shop?find=1" viewTransition aria-label="Search pieces"><Icon name="search" /></Link>
          <Link className="round not-phone" to="/tray" viewTransition aria-label={`Your tray, ${tray.length} pieces`}><HeartIcon />{tray.length > 0 && <b key={tray.length}>{tray.length}</b>}</Link>
        </div>
      </div>
      <nav className="head__menu not-phone" aria-label="Categories">
        <NavLink to="/explore" viewTransition>Explore All</NavLink>
        {CATEGORIES.map(c => <Link key={c} to={`/shop?category=${c}`} viewTransition aria-current={cat === c ? 'page' : undefined}>{c}</Link>)}
        <NavLink to="/about" viewTransition>How we pick</NavLink>
      </nav>
    </header>
  );
}

function TabBar({ openCode }) {
  const tray = useTray();
  return (
    <nav className="tabs only-phone" aria-label="Main">
      <NavLink to="/" end viewTransition><Icon name="home" />Home</NavLink>
      <NavLink to="/explore" viewTransition><Icon name="shop" />Explore</NavLink>
      <button type="button" className="tabs__code" onClick={openCode}><i><Icon name="tag" /></i>Code</button>
      <NavLink to="/tray" viewTransition><HeartIcon />{tray.length > 0 && <b key={tray.length}>{tray.length}</b>}Tray</NavLink>
      <NavLink to="/about" viewTransition><Icon name="about" />About</NavLink>
    </nav>
  );
}

function CodeSheet({ open, close }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) { d.showModal(); lenis?.stop(); }
    if (!open && d.open) d.close();
    if (!open) lenis?.start();
  }, [open]);
  return (
    <dialog className="sheet" ref={ref} onClose={close} onClick={e => e.target === ref.current && close()} aria-label="Find a piece by its video code">
      {open && <CodeTag autoFocus onOpen={close} />}
      <button type="button" className="sheet__close" onClick={close}>Close</button>
    </dialog>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="foot__in">
        <p className="foot__name"><Name /></p>
        <p className="foot__line">Need the dress to go with it?</p>
        <Clasp href="https://for-pretty-women.web.app/">See our clothes</Clasp>
        <div className="foot__cols">
          <nav aria-label="Shop">{CATEGORIES.map(c => <Link key={c} to={`/shop?category=${c}`} viewTransition>{c}</Link>)}</nav>
          <nav aria-label="More"><Link to="/explore" viewTransition>Explore All</Link><Link to="/tray" viewTransition>Your tray</Link><Link to="/about" viewTransition>How we pick</Link><Link to="/privacy" viewTransition>Privacy</Link></nav>
          <p>Some links here are affiliate links. If you buy through one, the store pays us a small commission and your price stays the same.</p>
          <p>Preview site: the pieces, prices and codes are placeholders. Photos from Unsplash.</p>
        </div>
      </div>
    </footer>
  );
}

/* First visit: a gold thread is drawn under the name as things load, then the page opens. */
function Loader() {
  const [step, setStep] = useState(() => (sessionStorage.getItem('pt-seen') ? 'gone' : 'load'));
  const thread = useRef(null);
  useEffect(() => {
    if (step === 'gone') return liftLoader();
    let live = true, done = 0;
    const jobs = [document.fonts?.ready, settled(), new Promise(r => setTimeout(r, calm ? 0 : 700))];
    const tick = () => { done++; thread.current?.style.setProperty('--p', done / jobs.length); };
    jobs.forEach(j => Promise.resolve(j).then(tick));
    const cap = new Promise(r => setTimeout(r, 4000));
    Promise.race([Promise.all(jobs), cap]).then(() => {
      if (!live) return;
      setStep('set');
      setTimeout(() => { if (live) { setStep('open'); setTimeout(liftLoader, calm ? 0 : 350); } }, calm ? 0 : 620);
      setTimeout(() => { if (live) { setStep('gone'); sessionStorage.setItem('pt-seen', '1'); } }, calm ? 50 : 1750);
    });
    return () => { live = false; };
  }, []);
  useLayoutEffect(() => { document.documentElement.classList.toggle('is-loading', step === 'load' || step === 'set'); }, [step]);
  if (step === 'gone') return null;
  return <div className={`loader is-${step}`} role="status" aria-label="Loading"><i className="loader__paper" /><div className="loader__name" ref={thread}><Name /></div></div>;
}

export default function Shell() {
  const [code, setCode] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setCode(false);
    if (lenis) { lenis.stop(); lenis.start(); }
    const t = setTimeout(() => ScrollTrigger.refresh(), 350);
    return () => clearTimeout(t);
  }, [pathname]);
  return (
    <>
      <a className="skip" href="#main">Skip to the pieces</a>
      <Header openCode={() => setCode(true)} />
      <main id="main"><Outlet context={{ openCode: () => setCode(true) }} /></main>
      <Footer />
      <TabBar openCode={() => setCode(true)} />
      <CodeSheet open={code} close={() => setCode(false)} />
      <Loader />
      <ScrollRestoration getKey={l => (l.key === 'default' ? l.pathname : l.key)} />
    </>
  );
}
