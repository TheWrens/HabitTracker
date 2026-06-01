// frontend/src/main.tsx
// frontend/src/main.tsx (Lines 1-4)
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './assets/main.css';

/**
 * Application Root Entry Point.
 * * Bootstraps the React application into the browser DOM.
 * Wraps the primary component tree in React.StrictMode to intentionally
 * highlight potential lifecycle, legacy API, or concurrency issues during development.
 */
const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Fatal Error: Failed to find the root DOM element to mount the React application. Ensure an element with id="root" exists in index.html.');
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);