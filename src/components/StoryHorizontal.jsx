import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { SCENES, STORY_TITLE } from '../config/site';
import { scrollToTarget } from '../lib/scroll';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

const pad = (n) => String(n).padStart(2, '0');

/**
 * Les trois scènes en défilement horizontal.
 * La section est épinglée sous l'en-tête ; le défilement vertical natif fait
 * glisser les photos de droite à gauche (scrub). Aucune capture de la molette.
 * - Chaque photo garde son format 16:9 (le texte incrusté « Yes » n'est jamais coupé).
 * - Légère parallaxe de l'image à l'intérieur de chaque panneau.
 * - Les textes apparaissent quand leur panneau arrive à l'écran.
 * Mouvement réduit : simple bande défilable à la main (scroll-snap), sans épinglage.
 */
export default function StoryHorizontal({ active }) {
  const root = useRef(null);
  const track = useRef(null);
  const reduced = usePrefersReducedMotion();
  const [current, setCurrent] = useState(0);

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const ctx = gsap.context(() => {
      const header = () => (window.matchMedia('(min-width: 768px)').matches ? 64 : 56);
      const distance = () => track.current.scrollWidth - window.innerWidth;

      const slide = gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: () => `top ${header()}px`,
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const i = Math.min(SCENES.length - 1, Math.round(self.progress * (SCENES.length - 1)));
            setCurrent((c) => (c === i ? c : i));
          },
        },
      });

      // Barre de progression
      gsap.fromTo('[data-progress]', { scaleX: 0 }, {
        scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: root.current, start: () => `top ${header()}px`, end: () => `+=${distance()}`, scrub: 0.8, invalidateOnRefresh: true },
      });

      gsap.utils.toArray('[data-panel]', root.current).forEach((panel, i) => {
        // Parallaxe interne : l'image glisse un peu moins vite que le panneau
        gsap.fromTo(panel.querySelector('[data-img]'), { xPercent: -6 }, {
          xPercent: 6, ease: 'none',
          scrollTrigger: { trigger: panel, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true },
        });
        // Panneau qui entre : léger zoom arrière
        gsap.fromTo(panel.querySelector('[data-frame]'), { scale: 0.9, opacity: 0.6 }, {
          scale: 1, opacity: 1, ease: 'none',
          scrollTrigger: { trigger: panel, containerAnimation: slide, start: 'left right', end: 'center center', scrub: true },
        });
        // Texte du panneau (le premier est animé à la fin de l'intro)
        const caption = panel.querySelectorAll('[data-caption] > *');
        if (caption.length && i > 0) {
          gsap.from(caption, {
            autoAlpha: 0, y: 12, filter: 'blur(6px)', duration: 1.2, stagger: 0.2, ease: 'power2.out',
            scrollTrigger: { trigger: panel, containerAnimation: slide, start: 'left 60%', once: true },
          });
        }
      });
    }, root);
    // Les images chargées modifient les largeurs : recalcul
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    return () => {
      window.removeEventListener('load', refresh);
      ctx.revert();
    };
  }, [reduced]);

  // Entrée du premier panneau à la fin de l'intro
  useLayoutEffect(() => {
    if (!active || reduced) return undefined;
    const first = root.current.querySelector('[data-panel]');
    const tl = gsap.timeline();
    tl.fromTo(first.querySelector('[data-frame]'), { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.6, ease: 'power3.out' }, 0);
    tl.from(first.querySelectorAll('[data-caption] > *'), { autoAlpha: 0, y: 12, filter: 'blur(6px)', duration: 1.2, stagger: 0.2, ease: 'power2.out' }, 0.5);
    tl.from('[data-story-ui]', { autoAlpha: 0, duration: 1 }, 0.9);
    return () => tl.kill();
  }, [active, reduced]);

  return (
    <section
      ref={root}
      id="histoire"
      aria-label="L'histoire : la demande, le oui, ensemble"
      className="relative z-10 overflow-hidden bg-ivoire"
    >
      <div className="flex h-[calc(100svh-3.5rem)] flex-col justify-center md:h-[calc(100svh-4rem)]">
        <div data-story-ui className="mb-10 flex flex-col items-center text-center text-[#3B2F26] lg:hidden">
          <p className="font-sans text-[0.8rem] font-light tracking-[0.2em] sm:text-[0.95rem]">{STORY_TITLE.lead}</p>
          <p className="mt-1 pl-[1.4em] font-manuscrite text-[2.6rem] leading-none sm:text-[3.2rem]">{STORY_TITLE.script}</p>
        </div>
        <div
          ref={track}
          className={`flex items-center gap-4 px-[6vw] md:gap-8 md:px-[8vw] ${reduced ? 'snap-x snap-mandatory overflow-x-auto' : 'w-max will-change-transform'}`}
        >
          {SCENES.map((scene, i) => (
            <article
              key={scene.id}
              id={scene.id}
              data-panel
              aria-label={scene.alt}
              className="w-[86vw] shrink-0 snap-center md:w-[min(76vw,calc((100svh-12rem)*1672/941))]"
            >
              <div data-frame className="relative aspect-[1672/941] overflow-hidden bg-[#EFE6DA] shadow-[0_40px_80px_-50px_rgba(59,47,38,0.45)]">
                <img
                  data-img
                  src={scene.src}
                  srcSet={`${scene.srcSmall} 960w, ${scene.src} 1672w`}
                  sizes="(min-width: 768px) 76vw, 86vw"
                  width={scene.width}
                  height={scene.height}
                  alt={scene.alt}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  fetchpriority={i === 0 ? 'high' : undefined}
                  decoding="async"
                  className="absolute inset-0 h-full w-full scale-[1.14] object-cover"
                />
                {scene.caption && <Caption caption={scene.caption} />}
              </div>
            </article>
          ))}
        </div>

        {/* Repères : compteur + progression */}
        <div data-story-ui className="mx-[6vw] mt-6 flex items-center gap-5 md:mx-[8vw] md:mt-8">
          <p className="font-sans text-[0.7rem] font-light tracking-[0.2em] text-[#3B2F26]/80" aria-live="polite">
            {pad(current + 1)} / {pad(SCENES.length)}
          </p>
          <div className="relative h-px flex-1 bg-[#3B2F26]/15">
            <span data-progress className="absolute inset-0 origin-left bg-[#3B2F26]/70" style={reduced ? { transform: 'scaleX(1)' } : undefined} />
          </div>
          {!reduced && (
            <p className="hidden font-sans text-[0.66rem] font-light tracking-[0.18em] text-[#3B2F26]/60 sm:block">Faites défiler</p>
          )}
        </div>
      </div>
    </section>
  );
}

/** Texte posé sur une photo, dans le style de la référence (sans fine + script). */
function Caption({ caption }) {
  const left = caption.placement === 'left';
  return (
    <div
      data-caption
      className={
        left
          ? 'absolute inset-y-0 left-[7%] flex max-w-[48%] flex-col justify-center text-[#4A3A2E]'
          : 'absolute inset-x-0 top-[9%] flex flex-col items-center text-[#4A3A2E]'
      }
    >
      <p className="font-sans text-[0.62rem] font-light tracking-[0.2em] sm:text-[0.9rem] lg:text-[1.05rem]">{caption.lead}</p>
      <p className={`-mt-1 font-manuscrite leading-[0.9] ${left ? 'pl-[0.7em] text-[2.4rem] sm:text-[3.8rem] lg:text-[5.2rem]' : 'pl-[1.4em] text-[1.7rem] sm:text-[2.4rem] lg:text-[3.1rem]'}`}>
        {caption.script}
      </p>
      {caption.text && (
        <p className="mt-1.5 max-w-[22rem] font-sans text-[0.5rem] font-light leading-relaxed tracking-[0.1em] text-[#4A3A2E]/85 sm:mt-3 sm:text-[0.72rem] lg:text-[0.8rem]">
          {caption.text}
        </p>
      )}
      {caption.cta && (
        <div>
          <a
            href={caption.cta.href}
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget(caption.cta.href);
            }}
            className="mt-2 inline-flex items-center border border-[#4A3A2E]/45 px-2.5 py-1 font-sans text-[0.48rem] font-light tracking-[0.16em] text-[#4A3A2E] transition-colors duration-500 ease-douce hover:border-[#4A3A2E] hover:bg-[#4A3A2E] hover:text-ivoire sm:mt-4 sm:px-4 sm:py-2 sm:text-[0.66rem]"
          >
            {caption.cta.label}
          </a>
        </div>
      )}
    </div>
  );
}
