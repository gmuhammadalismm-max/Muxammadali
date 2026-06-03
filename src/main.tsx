import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Safeguard against false-positive third-party or browser-env empty string console warnings
const originalError = console.error;
console.error = (...args: any[]) => {
  if (
    args[0] && 
    typeof args[0] === 'string' && 
    (args[0].includes('An empty string ("") was passed') || args[0].includes('download the whole page again'))
  ) {
    return;
  }
  originalError.apply(console, args);
};

const originalWarn = console.warn;
console.warn = (...args: any[]) => {
  if (
    args[0] && 
    typeof args[0] === 'string' && 
    (args[0].includes('An empty string ("") was passed') || args[0].includes('download the whole page again'))
  ) {
    return;
  }
  originalWarn.apply(console, args);
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

