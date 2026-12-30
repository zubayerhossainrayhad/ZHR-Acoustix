// Sends what a customer writes on the Contact page to the server.
import { api } from '../../data/api.js';

document.addEventListener(
  'submit',
  (e) => {
    if (window.location.pathname !== '/contact') return;
    const [name, email, topic, text] = [
      ...e.target.querySelectorAll('input, select, textarea'),
    ].map((f) => f.value);
    api('/messages', 'POST', { name, email, topic, text }).catch((err) => alert(err.message));
  },
  true,
);
