import { useOutletContext } from 'react-router-dom';
import { Clasp, Ribbon } from '../components/bits.jsx';

export default function NotFound() {
  const shell = useOutletContext();
  return (
    <section className="plainpage plainpage--lost">
      <title>Not found | Pretty Touch</title>
      <h1 className="big">This one slipped off the tray</h1>
      <p>The page is gone, or the code has a wrong number in it.</p>
      <div className="row"><Ribbon to="/explore">Explore All</Ribbon>{shell && <Clasp onClick={shell.openCode}>Try a code</Clasp>}</div>
    </section>
  );
}
