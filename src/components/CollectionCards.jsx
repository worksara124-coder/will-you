import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from '../lib/gsap';
import { COLLECTION, ORDER, RINGS } from '../config/site';
import OrderModal from './OrderModal';
import RingDetail from './RingDetail';
import { getPrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const BTN =
  'mt-4 inline-flex w-full items-center justify-center border border-[#3B2F26]/40 px-4 py-2.5 font-sans text-[0.72rem] font-light tracking-[0.18em] text-[#3B2F26] transition-colors duration-500 ease-douce hover:border-[#3B2F26] hover:bg-[#3B2F26] hover:text-ivoire';

/** Dernière section : les bagues présentées en petites cartes, avec bouton « Commander ». */
export default function CollectionCards() {
  const root = useRef(null);
  const [ring, setRing] = useState(null); // bague en cours de commande
  const [detail, setDetail] = useState(null); // index de la fiche ouverte

  // Lien direct vers une fiche : #bague-<id>
  useEffect(() => {
    const fromHash = () => {
      const m = window.location.hash.match(/^#bague-(.+)$/);
      const i = m ? RINGS.findIndex((r) => r.id === m[1]) : -1;
      setDetail(i >= 0 ? i : null);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const showDetail = useCallback((i) => {
    setDetail(i);
    history.replaceState(null, '', i === null ? window.location.pathname + window.location.search : `#bague-${RINGS[i].id}`);
  }, []);
  const closeDetail = useCallback(() => showDetail(null), [showDetail]);
  const closeOrder = useCallback(() => setRing(null), []);

  useLayoutEffect(() => {
    if (getPrefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('[data-head] > *', {
        autoAlpha: 0, y: 10, duration: 1.2, stagger: 0.15, ease: 'power2.out',
        scrollTrigger: { trigger: root.current, start: 'top 75%', once: true },
      });
      gsap.from('[data-card]', {
        autoAlpha: 0, y: 24, duration: 1.1, stagger: 0.12, ease: 'power2.out',
        scrollTrigger: { trigger: '[data-cards]', start: 'top 80%', once: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="collection" ref={root} aria-labelledby="collection-titre" className="relative z-10 scroll-mt-16 bg-ivoire px-5 py-20 md:px-10 md:py-28">
      <div data-head className="flex flex-col items-center text-center">
        <h2 id="collection-titre" className="font-sans text-[0.8rem] font-light tracking-[0.18em] text-[#3B2F26] md:text-[0.95rem]">
          {COLLECTION.lead}
        </h2>
        <p aria-hidden="true" className="mt-1 pl-[1.4em] font-manuscrite text-[2.4rem] leading-none text-[#3B2F26] md:text-[3.1rem]">
          {COLLECTION.script}
        </p>
      </div>

      <ul data-cards className="mx-auto mt-12 grid max-w-[1200px] grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:mt-16 lg:grid-cols-5 lg:gap-x-6">
        {RINGS.map((r, i) => (
          <li key={r.id} data-card className="group">
            <article className="flex h-full flex-col">
              <button
                type="button"
                onClick={() => showDetail(i)}
                aria-haspopup="dialog"
                aria-label={`Voir la bague ${r.name}`}
                className="block w-full text-left"
              >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#EFE6DA]">
                <img
                  src={r.image.src}
                  width="640"
                  height="800"
                  alt={r.image.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-douce group-hover:scale-[1.04]"
                />
                <span className="absolute inset-x-0 bottom-0 translate-y-full bg-ivoire/85 py-2 text-center font-sans text-[0.66rem] font-light tracking-[0.18em] text-[#3B2F26] backdrop-blur-sm transition-transform duration-700 ease-douce group-hover:translate-y-0 group-focus-within:translate-y-0">
                  Voir la bague
                </span>
              </div>
              <h3 className="mt-4 font-manuscrite text-[1.9rem] leading-none text-[#3B2F26]">{r.name}</h3>
              <p className="mt-2 font-sans text-[0.68rem] font-light tracking-[0.14em] text-noir/75">{r.cut}</p>
              </button>
              <div className="mt-auto">
                <button type="button" className={BTN} onClick={() => setRing(r)} aria-haspopup="dialog">
                  {ORDER.label}
                  <span className="sr-only"> la bague {r.name}</span>
                </button>
              </div>
            </article>
          </li>
        ))}
      </ul>
      <RingDetail index={detail} onChange={showDetail} onClose={closeDetail} onOrder={setRing} paused={!!ring} />
      <OrderModal ring={ring} onClose={closeOrder} />
    </section>
  );
}
