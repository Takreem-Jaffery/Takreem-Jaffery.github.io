// Uses the author's own library (@glassware/core) on the site's nav and contact buttons.
import '@glassware/core/glassware.css';
import './glass.css';
import { attach } from '@glassware/core';

const handles = [];
const navHandles = [];
const mode = () => (document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

function apply() {
  document.querySelectorAll('.icon-link, .theme-toggle, .nav-toggle, .clink').forEach((el) => {
    if (el.dataset.glass) return;
    el.dataset.glass = '1';
    const isContact = el.classList.contains('clink');
    try {
      const h = attach(el, {
        type: 'frosted',
        transparency: isContact ? 0.2 : 0.18,
        blur: 12,
        radius: isContact ? 24 : 19,
        edgeReflection: 0.5,
        contrastMode: mode(),
      });
      handles.push(h);
      if (!isContact) navHandles.push(h);
    } catch (e) { /* plain buttons remain */ }
  });
}

// The recorded glass sounds (~110 KB) load after the page is idle, for the top buttons only.
function loadSounds() {
  import('@glassware/sounds-glass')
    .then(({ glass }) => {
      navHandles.forEach((h) => { try { h.update({ sound: 'tick', soundVolume: 0.5 }); } catch (e) {} });
    })
    .catch(() => {});
}

function start() {
  setTimeout(apply, 0); // nav-toggle is injected by extras.js
  new MutationObserver(() => {
    handles.forEach((h) => { try { h.update({ contrastMode: mode() }); } catch (e) {} });
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1500));
  idle(() => setTimeout(loadSounds, 300));
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();