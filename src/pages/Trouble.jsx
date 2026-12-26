import { useEffect } from 'react';
import { useRouteError } from 'react-router-dom';
import { Ribbon } from '../components/bits.jsx';

/* Shown if a page breaks or cannot load, for example when the connection drops. */
export default function Trouble() {
  const error = useRouteError();
  useEffect(() => { console.error(error); }, [error]);
  return (
    <section className="plainpage plainpage--lost">
      <title>Something went wrong | Pretty Touch</title>
      <h1 className="big">A clasp came loose</h1>
      <p>This page did not load. Check your connection and try again.</p>
      <Ribbon onClick={() => location.reload()}>Try again</Ribbon>
    </section>
  );
}
