import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import '@fontsource/elsie-swash-caps/latin-400.css';
import '@fontsource/elsie/latin-400.css';
import '@fontsource/jost/latin-400.css';
import '@fontsource/jost/latin-500.css';
import '@fontsource/jost/latin-ext-400.css';
import '@fontsource/jost/latin-ext-500.css';
import './styles/base.css';
import './styles/shell.css';
import './styles/home.css';
import './styles/pages.css';
import './styles/explore.css';
import { loadCatalog } from './lib/catalog.js';
import Shell from './components/Shell.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import Trouble from './pages/Trouble.jsx';

const page = load => async () => ({ Component: (await load()).default });

const router = createBrowserRouter([
  {
    id: 'root', path: '/', Component: Shell, ErrorBoundary: Trouble, loader: loadCatalog, shouldRevalidate: () => false, HydrateFallback: () => null,
    children: [{ ErrorBoundary: Trouble, children: [
      { index: true, Component: Home },
      { path: 'explore', lazy: page(() => import('./pages/Explore.jsx')) },
      { path: 'shop', lazy: page(() => import('./pages/Shop.jsx')) },
      { path: 'piece/:code', lazy: page(() => import('./pages/Piece.jsx')) },
      { path: 'tray', lazy: page(() => import('./pages/Tray.jsx')) },
      { path: 'about', lazy: page(() => import('./pages/About.jsx')) },
      { path: 'privacy', lazy: page(() => import('./pages/Privacy.jsx')) },
      { path: '*', Component: NotFound }
    ] }]
  }
]);

createRoot(document.getElementById('root')).render(<RouterProvider router={router} />);

if (import.meta.env.PROD && 'serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
