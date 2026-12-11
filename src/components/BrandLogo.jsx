import { useId } from 'react';
import { BRAND } from '../config/site';

/* Dégradé or relevé sur le logo fourni (clair ↔ foncé, effet métal) */
export const OR_TEXTE =
  'linear-gradient(90deg, #8F6C2C 0%, #B8954F 30%, #D6B877 50%, #A8853F 75%, #8F6C2C 100%)';

/**
 * Point d'interrogation-bague de WILL YOU? — redessiné en SVG d'après le logo.
 * Les tracés portent pathLength="1" pour l'animation « dessin au trait ».
 * tone : 'or' (dégradé doré) ou 'blanc'.
 */
export function RingMark({ className = '', tone = 'or', title }) {
  const id = useId().replace(/:/g, '');
  const paint = tone === 'blanc' ? '#FFFFFF' : `url(#or-${id})`;
  return (
    <svg
      viewBox="7 5 25 44"
      fill="none"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id={`or-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D2B26E" />
          <stop offset="0.45" stopColor="#A8853F" />
          <stop offset="0.7" stopColor="#94702F" />
          <stop offset="1" stopColor="#C29E57" />
        </linearGradient>
      </defs>
      <g stroke={paint} strokeLinecap="round" strokeLinejoin="round">
        {/* anneau + crochet du « ? » */}
        <path data-trait pathLength="1" strokeWidth="2.2" d="M9.8 24.5 A9.8 9.8 0 1 1 22.5 33.6 Q19.8 34.6 19.8 37 V40" />
        {/* diamant */}
        <path data-trait pathLength="1" strokeWidth="1" d="M15.6 7.4 H24 L25.6 10.2 L19.8 16.4 L14 10.2 Z" />
        <path data-trait-fin pathLength="1" strokeWidth="0.6" d="M14 10.2 H25.6 M17.6 7.4 L17 10.2 L19.8 16.4 M22 7.4 L22.6 10.2 L19.8 16.4 M19.8 7.4 V10.2" />
      </g>
      {/* point */}
      <circle data-point cx="19.8" cy="45.6" r="2.1" fill={paint} />
    </svg>
  );
}

const goldText = (gradient = OR_TEXTE) => ({
  backgroundImage: gradient,
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
});

/**
 * « will » (Jost fine, minuscules) + « You » (script Allura) — d'après le logo fourni.
 * data-will / data-you : parties animables séparément.
 */
function Wordmark({ tone }) {
  const gold = tone !== 'blanc';
  return (
    <span aria-hidden="true" className={`flex items-baseline whitespace-nowrap leading-none ${gold ? '' : 'text-white'}`}>
      <span data-will className="mr-[0.24em] font-logo text-[0.34em] font-light tracking-[0.08em]" style={gold ? goldText() : undefined}>
        will
      </span>
      <span
        data-you
        className="inline-block pr-[0.08em] font-logo-script text-[1em]"
        style={gold ? goldText('linear-gradient(100deg, #94702F 0%, #C6A35E 30%, #DDC285 42%, #A8853F 64%, #8C6A2B 100%)') : undefined}
      >
        You
      </span>
    </span>
  );
}

/**
 * Logo WILL YOU? Joaillerie (version « will You ? »).
 * - variant="stack"  : logo + JOAILLERIE (pied de page)
 * - variant="inline" : logo sur une ligne (en-tête)
 * - tone="or" (fond clair) | tone="blanc" (fond doré)
 */
export default function BrandLogo({ variant = 'stack', size = 'md', tone = 'or', className = '' }) {
  const mark = <RingMark tone={tone} className="ml-[0.08em] h-[0.62em] w-auto self-start" />;
  if (variant === 'inline') {
    return (
      <span role="img" aria-label={BRAND.alt} className={`flex items-start text-[2.1rem] md:text-[2.4rem] ${className}`}>
        <Wordmark tone={tone} />
        {mark}
      </span>
    );
  }
  const s = {
    sm: { word: 'text-[2.6rem]', base: 'mt-1 text-[0.5rem]' },
    md: { word: 'text-[4.4rem] md:text-[5.6rem]', base: 'mt-2 text-[0.62rem] md:text-[0.7rem]' },
  }[size];
  return (
    <div role="img" aria-label={BRAND.alt} className={`flex flex-col items-center ${className}`}>
      <div className={`flex items-start ${s.word}`}>
        <Wordmark tone={tone} />
        {mark}
      </div>
      <p
        aria-hidden="true"
        data-baseline
        className={`${s.base} pl-[0.6em] font-logo font-normal uppercase tracking-[0.6em] ${tone === 'blanc' ? 'text-white' : 'text-[#94702F]'}`}
      >
        {BRAND.baseline}
      </p>
    </div>
  );
}
