import { useRouteLoaderData } from 'react-router-dom';
import { products } from '../data/products.js';

export const CATEGORIES = ['Jewellery', 'Hair', 'Heels', 'Shoes', 'Bags', 'Extras'];
export const OCCASIONS = ['Everyday', 'Office', 'Date night', 'Party', 'Wedding', 'Festive', 'Vacation', 'Gift'];

/* The only place that knows where pieces come from. Swap this body for a Firestore read later. */
export async function loadCatalog() {
  return products;
}

export const useCatalog = () => useRouteLoaderData('root') ?? [];

export const rupees = n => '₹' + n.toLocaleString('en-IN');

/* Pieces that finish the look: one from each other category, sharing an occasion where possible. */
export function goesWith(piece, all) {
  const used = new Set([piece.category]);
  return [...all]
    .sort((a, b) => shared(b, piece) - shared(a, piece))
    .filter(p => !used.has(p.category) && used.add(p.category))
    .slice(0, 4);
}
const shared = (a, b) => a.occasions.filter(o => b.occasions.includes(o)).length;
