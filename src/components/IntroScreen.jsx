import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { INTRO } from '../config/site';
import { getPrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import BrandLogo from './BrandLogo';

/**
 * Intro très simple, sans bouton : fond ivoire, le logo apparaît doucement,
 * reste un instant, puis l'écran se lève pour révéler la page.
 * Un clic ou une touche la passe. Une fois par session.
 */
export default function IntroScreen({ onEnter, onDone }) {
  const root = useRef(null);
  const leaving = useRef(false);

  useLayoutEffect(() => {
    const reduced = getPrefersReducedMotion();
    let intro;

    const leave = () => {
      if (leaving.current) return;
      leaving.current = true;
      intro?.kill();
      onEnter();
      if (reduced) {
        gsap.to(root.current, { autoAlpha: 0, duration: 0.35, onComplete: onDone });
        return;
      }
      gsap
        .timeline({ onComplete: onDone })
        .to('[data-intro-logo]', { autoAlpha: 0, y: -12, duration: 0.6, ease: 'power2.in' })
        .to(root.current, { yPercent: -100, duration: 1.1, ease: 'power3.inOut' }, '-=0.15');
    };

    const ctx = gsap.context(() => {
      if (reduced) {
        intro = gsap.timeline().from('[data-intro-logo]', { autoAlpha: 0, duration: 0.4 }).to({}, { duration: 0.9, onComplete: leave });
        return;
      }
      intro = gsap
        .timeline({ delay: 0.25 })
        .from('[data-intro-logo]', { autoAlpha: 0, y: 14, filter: 'blur(8px)', duration: 1.6, ease: 'power2.out' })
        .from('[data-baseline]', { autoAlpha: 0, letterSpacing: '1em', duration: 1.2, ease: 'power2.out' }, '-=0.9')
        .to({}, { duration: INTRO.holdSeconds, onComplete: leave });
    }, root);

    const el = root.current;
    el.addEventListener('pointerdown', leave);
    window.addEventListener('keydown', leave);
    return () => {
      el.removeEventListener('pointerdown', leave);
      window.removeEventListener('keydown', leave);
      ctx.revert();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[70] flex cursor-pointer items-center justify-center bg-ivoire"
      role="dialog"
      aria-modal="true"
      aria-label="WILL YOU? Joaillerie — appuyez sur une touche pour passer l'introduction"
    >
      <div data-intro-logo className="px-6">
        <BrandLogo />
      </div>
    </div>
  );
}
