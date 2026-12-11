import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { MOMENT } from '../config/site';
import { getPrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { RingMark } from './BrandLogo';

// Position, taille et vitesse de chaque photo flottante (profondeur différente)
const FLOAT = [
  { cls: 'left-[4%] top-[12%] w-[24vw] max-w-[230px] sm:left-[7%]', depth: 1.3, rot: -4 },
  { cls: 'right-[5%] top-[8%] w-[20vw] max-w-[190px] sm:right-[9%]', depth: 0.8, rot: 3 },
  { cls: 'left-[9%] bottom-[8%] w-[18vw] max-w-[170px] sm:left-[14%]', depth: 0.6, rot: 3 },
  { cls: 'right-[4%] bottom-[12%] w-[25vw] max-w-[240px] sm:right-[8%]', depth: 1.1, rot: -3 },
];

/**
 * Section animée au scroll (défilement natif, aucune capture de la molette) :
 * - le contenu reste en place (sticky) pendant la traversée de la section ;
 * - le « ? »-bague se dessine au trait ;
 * - la phrase s'allume mot à mot ;
 * - quatre photos flottent autour à des vitesses différentes (parallaxe).
 * Mouvement réduit : tout est affiché, sans animation.
 */
export default function MomentSection() {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (getPrefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const words = q('[data-word]');
      const traits = q('[data-trait], [data-trait-fin]');
      gsap.set(traits, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(q('[data-point]'), { autoAlpha: 0, scale: 0.3, transformOrigin: '50% 50%' });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.8 },
      });
      tl.to(traits, { strokeDashoffset: 0, duration: 1.2, stagger: 0.15 }, 0)
        .to(q('[data-point]'), { autoAlpha: 1, scale: 1, duration: 0.3 }, 1.2)
        .fromTo(words, { opacity: 0.12, filter: 'blur(3px)', y: 6 }, { opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.5, stagger: 0.3 }, 0.6)
        .to({}, { duration: 0.9 }); // la phrase complète reste affichée avant la fin de la section

      // Photos flottantes : chacune à sa vitesse sur toute la traversée de la section
      q('[data-float]').forEach((el, i) => {
        const f = FLOAT[i];
        gsap.fromTo(
          el,
          { yPercent: 60 * f.depth, rotate: f.rot * 2, scale: 0.92 },
          {
            yPercent: -60 * f.depth, rotate: -f.rot, scale: 1, ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
          }
        );
        gsap.from(el, { autoAlpha: 0, duration: 1.2, ease: 'power2.out', scrollTrigger: { trigger: root.current, start: 'top 70%', once: true } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="moment" aria-label="Une question, un regard, un oui pour toujours" className="relative z-10 h-[220svh] bg-ivoire">
      <div className="sticky top-14 flex h-[calc(100svh-3.5rem)] items-center justify-center overflow-hidden md:top-16 md:h-[calc(100svh-4rem)]">
        {/* Photos flottantes */}
        {MOMENT.floating.map((img, i) => (
          <div key={img.src} data-float aria-hidden="true" className={`absolute aspect-[4/5] overflow-hidden shadow-[0_30px_60px_-30px_rgba(59,47,38,0.35)] ${FLOAT[i].cls}`}>
            <img src={img.src} alt="" width="640" height="800" loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </div>
        ))}

        {/* Texte */}
        <div className="relative z-10 flex flex-col items-center px-6 text-center text-[#3B2F26]">
          <RingMark className="h-14 w-auto md:h-16" />
          <div className="mt-8">
            {MOMENT.lines.map((line, li) =>
              line.script ? (
                <p key={li} data-script className="mt-2 pl-[1em] font-manuscrite text-[3rem] leading-none sm:text-[4.2rem] lg:text-[5.4rem]">
                  {line.text.split(' ').map((w, wi) => (
                    <span key={wi} data-word className="inline-block">
                      {w}&nbsp;
                    </span>
                  ))}
                </p>
              ) : (
                <p key={li} className="font-sans text-[1.05rem] font-light tracking-[0.22em] sm:text-[1.3rem] lg:text-[1.55rem]">
                  {line.text.split(' ').map((w, wi) => (
                    <span key={wi} data-word className="inline-block">
                      {w}&nbsp;
                    </span>
                  ))}
                </p>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
