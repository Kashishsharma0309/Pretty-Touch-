import { calm, gsap, useMotion } from '../lib/motion.js';
import { unsplash } from '../lib/photos.js';
import { Ribbon, Photo } from '../components/bits.jsx';

const PARTS = [
  { head: 'We look at far too much', text: 'Reels, bestseller lists, the earrings that are suddenly on everyone. Most of it never makes it here.', id: '1728046758998-112aba6d99cb', alt: 'Bangles, pearls and earrings on pink fabric' },
  { head: 'We keep the ones worth wearing', text: 'A good shape, a fair price and something you will reach for more than once. If we would not send it to a friend, it does not go up.', id: '1782135933410-9fa74bdadf8c', alt: 'Pearl earrings beside a pink carnation' },
  { head: 'You buy it from the store', text: 'Every piece opens at the shop that sells it. You pay them, they deliver it, and they handle returns.', id: '1681747685985-a401c271156c', alt: 'A quilted rose handbag on marble' }
];

export default function About() {
  const root = useMotion(el => {
    if (calm) return;
    el.querySelectorAll('.say').forEach(s => {
      gsap.fromTo(s.querySelector('.stop__cut'), { '--open': 0 }, { '--open': 1, ease: 'power2.out', scrollTrigger: { trigger: s, start: 'top 90%', end: 'top 35%', scrub: .5 } });
      gsap.fromTo(s.querySelector('.photo'), { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: s, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  });
  return (
    <>
      <title>How we pick | Pretty Touch</title>
      <section className="about" ref={root}>
        <h1 className="big">Picked by hand, one piece at a time</h1>
        {PARTS.map(p => <div className="say" key={p.head}><div className="stop__cut"><Photo photo={{ src: unsplash(p.id), pos: '50% 50%' }} alt={p.alt} sizes="(max-width: 760px) 90vw, 45vw" /></div><div><h2>{p.head}</h2><p>{p.text}</p></div></div>)}
        <div className="about__money"><h2>How we make money</h2><p>Some links on this site are affiliate links. When you buy through one, the store pays us a small commission. You pay the same price either way.</p><p>Stores change prices and run out of sizes without telling us, so check the final price on their page before you pay.</p><Ribbon to="/explore">Explore All</Ribbon></div>
      </section>
    </>
  );
}
