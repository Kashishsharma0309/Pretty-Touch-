import { useRef } from 'react';
import { Link, useViewTransitionState } from 'react-router-dom';
import { rupees } from '../lib/catalog.js';
import { toggleTray, useTray } from '../lib/tray.js';
import { calm, mouse } from '../lib/motion.js';
import { HeartIcon, Photo } from './bits.jsx';

export function KeepButton({ piece, label = false }) {
  const kept = useTray().includes(piece.code);
  return (
    <button type="button" className={`keep ${label ? 'keep--label' : ''}`} aria-pressed={kept} aria-label={`${kept ? 'Take off' : 'Add to'} your tray: ${piece.name}`} onClick={() => toggleTray(piece.code)}>
      <HeartIcon />{label && <span>{kept ? 'On your tray' : 'Add to tray'}</span>}
    </button>
  );
}

/* Shown like jewellery on a display card: cut corners, a pink to mint edge, and nothing printed over the photo. */
export default function PieceCard({ piece, sizes = '(max-width: 760px) 50vw, 20vw', className = '', eager, morph = true }) {
  const to = `/piece/${piece.code}`;
  const opening = useViewTransitionState(to);
  const ref = useRef(null);

  const tilt = e => {
    const el = ref.current, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    el.style.setProperty('--ry', `${x * 11}deg`); el.style.setProperty('--rx', `${y * -9}deg`);
    el.style.setProperty('--gx', `${x * 90}%`);
  };
  const rest = () => ['--ry', '--rx', '--gx'].forEach(p => ref.current.style.removeProperty(p));
  const live = mouse && !calm ? { onPointerMove: tilt, onPointerLeave: rest } : {};

  return (
    <article className={`card ${className}`} ref={ref} {...live}>
      <div className="card__body">
        <Link className="card__link" to={to} viewTransition aria-label={`${piece.name}, ${rupees(piece.price)}`}>
          <div className="card__edge" style={opening && morph ? { viewTransitionName: 'piece-photo' } : undefined}>
            <div className="card__face"><Photo photo={piece.photo} alt="" sizes={sizes} eager={eager} /><i className="card__shine" /></div>
          </div>
        </Link>
      </div>
      <div className="card__words"><h3>{piece.name}</h3><div className="card__row"><p>{rupees(piece.price)}</p><span className="code" aria-label={`Video code ${piece.code}`}>{piece.code}</span><KeepButton piece={piece} /></div></div>
    </article>
  );
}
