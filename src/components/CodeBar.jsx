import { useId, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCatalog } from '../lib/catalog.js';
import { Ribbon } from './bits.jsx';

/* Type the number from a video and go straight to the piece. */
export default function CodeBar() {
  const all = useCatalog(), go = useNavigate(), id = useId(), box = useRef(null);
  const [code, setCode] = useState(''), [said, setSaid] = useState('');
  function find(e) {
    e.preventDefault();
    if (all.some(p => p.code === code)) return go(`/piece/${code}`, { viewTransition: true });
    setSaid(code.length < 4 ? 'The code has four numbers.' : 'No piece has that code. Check the video again.'); box.current.focus();
  }
  return (
    <form className="codebar" onSubmit={find} noValidate>
      <label htmlFor={id}>Code from the video</label>
      <div className="codebar__row">
        <div className="codebar__tag"><input id={id} ref={box} value={code} onChange={e => { setCode(e.target.value.replace(/\D/g, '').slice(0, 4)); setSaid(''); }} inputMode="numeric" autoComplete="off" placeholder="5001" aria-describedby={id + 'm'} aria-invalid={!!said} /></div>
        <Ribbon type="submit">Find it</Ribbon>
      </div>
      <p id={id + 'm'} aria-live="polite">{said}</p>
    </form>
  );
}
