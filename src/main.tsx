import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

// Activate non-render-blocking Google Fonts without inline HTML event handlers (strict CSP)
const fontLink = document.getElementById('google-fonts-css') as HTMLLinkElement | null;
if (fontLink) {
  fontLink.media = 'all';
}

const rootEl = document.getElementById('root');
if (!rootEl) {
  throw new Error('Root mount element #root not found in index.html');
}

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>
);
