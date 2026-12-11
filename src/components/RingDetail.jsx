import { useEffect, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { gsap } from '../lib/gsap';
import { ORDER, RINGS } from '../config/site';
import { setScrollLocked } from '../lib/scroll';
import { trapFocus } from '../lib/focusTrap';
import { getPrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const pad = (n) => String(n).padStart(2, '0');

/**
 * Fiche d'une bague, plein écran : grande photo, nom, taille, description,
 * bouton « Commander », navigation précédente / suivante (flèches du clavier aussi).
 * Accessible : role="dialog", focus piégé puis restitué, Échap pour fermer.
 * `paused` : une fenêtre de commande est ouverte par-dessus (clavier laissé à celle-ci).
 */
export default function RingDetail({ index, onChange, onClose, onOrder, paused }) {
  const root = useRef(null);
  const closeBtn = useRef(null);
  const opener = useRef(null);
  const open = index !== null;
  const ring = open ? RINGS[index] : null;

  // Ouverture / fermeture : verrou, focus, animation d'entrée
  useLayoutEffect(() => {
    if (!open) return undefined;
    opener.current = document.activeElement;
    setScrollLocked(true);
    const reduced = getPrefersReducedMotion();
    gsap.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: reduced ? 0.15 : 0.5, ease: 'power2.out' });
    closeBtn.current?.focus({ preventScroll: true });
    return () => {
      setScrollLocked(false);
      opener.current?.focus?.({ preventScroll: true });
    };
  }, [open]);

  // Changement de bague : fondu de la photo et des textes
  useLayoutEffect(() => {
    if (!open || getPrefersReducedMotion()) return;
    const q = gsap.utils.selector(root);
    gsap.fromTo(q('[data-detail-img]'), { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: 1, ease: 'power2.out' });
    gsap.fromTo(q('[data-detail-text] > *'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power2.out', delay: 0.15 });
  }, [index, open]);

  // Clavier
  useEffect(() => {
    if (!open || paused) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onChange((index + 1) % RINGS.length);
      else if (e.key === 'ArrowLeft') onChange((index - 1 + RINGS.length) % RINGS.length);
      else trapFocus(e, root.current);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, paused, index, onChange, onClose]);

  if (!open) return null;

  const prev = () => onChange((index - 1 + RINGS.length) % RINGS.length);
  const next = () => onChange((index + 1) % RINGS.length);
  const navBtn =
    'flex h-11 w-11 items-center justify-center border border-[#3B2F26]/30 text-[#3B2F26] transition-colors duration-500 hover:border-[#3B2F26] hover:bg-[#3B2F26] hover:text-ivoire';

  return createPortal(
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-labelledby="fiche-titre"
      className="fixed inset-0 z-[55] flex flex-col overflow-y-auto bg-ivoire lg:flex-row lg:overflow-hidden"
    >
      {/* Photo */}
      <div className="relative h-[52svh] w-full shrink-0 overflow-hidden bg-[#EFE6DA] lg:h-full lg:w-[58%]">
        <img
          key={ring.id}
          data-detail-img
          src={ring.detail.src}
          width={ring.detail.width}
          height={ring.detail.height}
          alt={ring.image.alt}
          className="h-full w-full object-cover"
          style={{ objectPosition: ring.detail.position }}
        />
      </div>

      {/* Informations */}
      <div className="relative flex flex-1 flex-col px-6 pb-8 pt-6 md:px-12 lg:justify-center lg:px-16">
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-10 items-center gap-2 px-2 font-sans text-[0.7rem] font-light tracking-[0.16em] text-[#3B2F26] md:right-8 md:top-8"
        >
          Fermer
          <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
          </svg>
        </button>

        <div key={ring.id} data-detail-text className="max-w-[420px]">
          <p className="font-sans text-[0.72rem] font-light tracking-[0.2em] text-[#3B2F26]/70" aria-live="polite">
            {pad(index + 1)} / {pad(RINGS.length)}
          </p>
          <h2 id="fiche-titre" className="mt-5 font-manuscrite text-[3.4rem] leading-none text-[#3B2F26] md:text-[4.4rem]">
            {ring.name}
          </h2>
          <p className="mt-3 font-sans text-[0.78rem] font-light tracking-[0.16em] text-[#3B2F26]/80">{ring.cut}</p>
          <span aria-hidden="true" className="mt-7 block h-px w-12 bg-[#A8853F]" />
          <p className="mt-7 font-sans text-[0.9rem] font-light leading-relaxed tracking-[0.06em] text-[#3B2F26]/85">
            {ring.description}
          </p>
          <button
            type="button"
            onClick={() => onOrder(ring)}
            aria-haspopup="dialog"
            className="mt-9 inline-flex items-center justify-center bg-[#3B2F26] px-10 py-3.5 font-sans text-[0.74rem] font-light tracking-[0.2em] text-ivoire transition-colors duration-500 hover:bg-[#2B2118]"
          >
            {ORDER.label}
          </button>
        </div>

        {/* Navigation entre les bagues */}
        <div className="mt-10 flex items-center gap-3 lg:absolute lg:bottom-10 lg:left-16 lg:mt-0">
          <button type="button" onClick={prev} className={navBtn} aria-label={`Bague précédente : ${RINGS[(index - 1 + RINGS.length) % RINGS.length].name}`}>
            <svg viewBox="0 0 16 10" className="h-2.5 w-4" fill="none" aria-hidden="true"><path d="M15 5H1M5 1L1 5l4 4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button type="button" onClick={next} className={navBtn} aria-label={`Bague suivante : ${RINGS[(index + 1) % RINGS.length].name}`}>
            <svg viewBox="0 0 16 10" className="h-2.5 w-4" fill="none" aria-hidden="true"><path d="M1 5h14M11 1l4 4-4 4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <div className="ml-3 flex items-center gap-2" aria-hidden="true">
            {RINGS.map((r, i) => (
              <span key={r.id} className={`block h-px transition-all duration-700 ${i === index ? 'w-8 bg-[#3B2F26]' : 'w-4 bg-[#3B2F26]/25'}`} />
            ))}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
