import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { OCCASIONS, useCatalog } from '../lib/catalog.js';
import { Clasp } from './bits.jsx';
import PieceGrid, { Cats, useFilter } from './PieceGrid.jsx';

const PRICES = [500, 1000, 1500, 2000];

/* Every piece, with search, filters and sorting. */
export default function Pieces() {
  const all = useCatalog(), { params, set, cat } = useFilter(), setParams = useSearchParams()[1];
  const day = params.get('for') ?? '', under = +(params.get('under') ?? 0), sort = params.get('sort') ?? 'new';
  const [find, setFind] = useState(''), box = useRef(null);

  useEffect(() => { if (params.get('find')) box.current.focus({ preventScroll: true }); }, [params.get('find')]);

  const words = find.trim().toLowerCase();
  const list = all
    .filter(p => (!cat || p.category === cat) && (!day || p.occasions.includes(day)) && (!under || p.price <= under) && (!words || `${p.name} ${p.category} ${p.code} ${p.note}`.toLowerCase().includes(words)))
    .sort((a, b) => (sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : +b.code - +a.code));

  return (
    <div className="shop">
      <Cats />
      <div className="sift">
        <label className="sift__find"><span className="vh">Search</span><input ref={box} type="search" value={find} onChange={e => setFind(e.target.value)} placeholder="Pearl, gold, bow…" /></label>
        <label>For <select value={day} onChange={e => set('for', e.target.value)}><option value="">any day</option>{OCCASIONS.map(o => <option key={o}>{o}</option>)}</select></label>
        <label>Under <select value={under || ''} onChange={e => set('under', e.target.value)}><option value="">any price</option>{PRICES.map(p => <option key={p} value={p}>₹{p.toLocaleString('en-IN')}</option>)}</select></label>
        <label>Sort <select value={sort} onChange={e => set('sort', e.target.value === 'new' ? '' : e.target.value)}><option value="new">newest</option><option value="low">price, low to high</option><option value="high">price, high to low</option></select></label>
        <p aria-live="polite">{list.length} {list.length === 1 ? 'piece' : 'pieces'}</p>
      </div>
      <PieceGrid list={list} />
      {!list.length && <div className="none"><p>Nothing matches all of that.</p><Clasp onClick={() => { setFind(''); setParams({}, { replace: true, preventScrollReset: true }); }}>Clear the filters</Clasp></div>}
    </div>
  );
}
