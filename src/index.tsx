import React from 'react';
import ReactDOM from 'react-dom';
import 'normalize.css';
import './theme/global.css';
import App from './App';

ReactDOM.render(<App />, document.getElementById('root'));

// This site is not a PWA. Remove any service worker a visitor may have kept
// from an earlier version so they always get the latest files.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker
    .getRegistrations()
    .then(registrations => registrations.forEach(r => r.unregister()))
    .catch(() => undefined);
}
