import { getPrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/** Défilement natif vers une ancre (#id). Respecte scroll-margin et prefers-reduced-motion. */
export function scrollToTarget(href, { focus = false } = {}) {
  const id = href.replace('#', '');
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: getPrefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  if (focus) {
    const heading = el.querySelector('h2, h1') || el;
    if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
  }
}

/**
 * Verrou de défilement avec compteur : plusieurs fenêtres peuvent se superposer
 * (fiche bague + fenêtre de commande) sans se débloquer mutuellement.
 */
let locks = 0;
export function setScrollLocked(locked) {
  locks = Math.max(0, locks + (locked ? 1 : -1));
  document.documentElement.classList.toggle('is-locked', locks > 0);
}
