import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../config/site';
import { scrollToTarget } from '../lib/scroll';
import BrandLogo from './BrandLogo';

/** En-tête discret : logo à gauche, lien Collection à droite. */
export default function Header({ visible }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={[
        'fixed inset-x-0 top-0 z-40 transition-[opacity,background-color,box-shadow] duration-700 ease-douce',
        visible ? 'opacity-100' : 'pointer-events-none opacity-0',
        'bg-ivoire', scrolled ? 'shadow-[0_1px_0_rgba(34,32,30,0.08)]' : '',
      ].join(' ')}
    >
      <nav aria-label="Navigation principale" className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-5 md:h-16 md:px-10">
        <a
          href="#top"
          aria-label="WILL YOU? Joaillerie — retour en haut de page"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
          }}
        >
          <BrandLogo variant="inline" className="!text-[2rem] md:!text-[2.4rem]" />
        </a>
        <ul className="flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative font-sans text-[0.8rem] font-light tracking-[0.18em] text-noir after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#A8853F] after:transition-transform after:duration-500 hover:after:scale-x-100 focus-visible:after:scale-x-100"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget(link.href);
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
