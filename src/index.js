import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { Splash } from './components/Splash';
import reportWebVitals from './reportWebVitals';

// WebKit can allow pinch zoom even with a fixed viewport scale.
if ('ongesturestart' in window || 'GestureEvent' in window) {
  const preventZoom = event => {
    if (event.cancelable) event.preventDefault();
  };
  document.addEventListener('gesturestart', preventZoom, { passive: false });
  document.addEventListener('gesturechange', preventZoom, { passive: false });
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
    <Splash />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

// Installed app / offline support (only in the production build)
if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => { navigator.serviceWorker.register('/sw.js').catch(() => {}) })
}
