import Pieces from '../components/Pieces.jsx';
import { useFilter } from '../components/PieceGrid.jsx';

export default function Shop() {
  const { cat } = useFilter();
  return (
    <>
      <title>{`${cat ?? 'All pieces'} | Pretty Touch`}</title>
      <div className="shophead"><h1 key={cat ?? 'all'}>{cat ?? 'All pieces'}</h1></div>
      <Pieces />
    </>
  );
}
