import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './style.css';

const root = document.getElementById('root');
createRoot(root).render(<App page={root.dataset.page} slug={root.dataset.slug} />);

document.querySelectorAll('link[rel="icon"]').forEach(el => el.remove());
const icon = document.createElement('link');
icon.rel = 'icon';
icon.type = 'image/svg+xml';
icon.href = (root.dataset.page === 'speaker' ? '../' : '') + 'favicon.svg';
document.head.appendChild(icon);
