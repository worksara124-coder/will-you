import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { PACKAGING } from '../config/site';
import { getPrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/** Dernière section : l'écrin et l'emballage de la maison. */
export default function PackagingSection() {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (getPrefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('[data-head] > *', {
        autoAlpha: 0, y: 10, filter: 'blur(4px)', duration: 1.2, stagger: 0.18, ease: 'power2.out',
        scrollTrigger: { trigger: root.current, start: 'top 75%', once: true },
      });
      // La photo se dévoile depuis le centre, puis recule légèrement au scroll
      gsap.fromTo('[data-frame]', { clipPath: 'inset(12% 18% 12% 18%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
        scrollTrigger: { trigger: '[data-frame]', start: 'top 90%', end: 'center 60%', scrub: 0.6 },
      });
      gsap.fromTo('[data-frame] img', { scale: 1.12 }, {
        scale: 1, ease: 'none',
        scrollTrigger: { trigger: '[data-frame]', start: 'top bottom', end: 'bottom top', scrub: 0.6 },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const img = PACKAGING.image;
  return (
    <section ref={root} id="ecrin" aria-labelledby="ecrin-titre" className="relative z-10 bg-ivoire px-5 pb-24 pt-4 md:px-10 md:pb-32">
      <div data-head className="flex flex-col items-center text-center">
        <h2 id="ecrin-titre" className="font-sans text-[0.8rem] font-light tracking-[0.18em] text-[#3B2F26] md:text-[0.95rem]">
          {PACKAGING.lead}
        </h2>
        <p aria-hidden="true" className="mt-1 pl-[1.4em] font-manuscrite text-[2.4rem] leading-none text-[#3B2F26] md:text-[3.1rem]">
          {PACKAGING.script}
        </p>
      </div>
      <div data-frame className="mx-auto mt-10 max-w-[1200px] overflow-hidden md:mt-14" style={{ aspectRatio: `${img.width} / ${img.height}` }}>
        <img
          src={img.src}
          srcSet={`${img.srcSmall} 960w, ${img.src} 1672w`}
          sizes="(min-width: 1280px) 1200px, 100vw"
          width={img.width}
          height={img.height}
          alt={img.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover will-change-transform"
        />
      </div>
    </section>
  );
}
