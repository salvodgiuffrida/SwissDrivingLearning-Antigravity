import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import './index.css';
import App from './App';

// Register offline-first PWA service worker (precaches entire SPA bundle + assets)
registerSW({
  immediate: true,
  onOfflineReady() {
    // App shell, lessons, signs, scenarios & quizzes are cached for offline use
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
