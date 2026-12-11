import { FOOTER } from '../config/site';
import BrandLogo from './BrandLogo';

/** Pied de page minimal. */
export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-noir/10 bg-ivoire px-6 pb-10 pt-14">
      <div className="flex flex-col items-center gap-6">
        <BrandLogo size="sm" />
        <p className="font-sans text-[0.68rem] font-light tracking-[0.14em] text-noir/65">{FOOTER.copyright}</p>
      </div>
    </footer>
  );
}
