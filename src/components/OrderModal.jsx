import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { gsap } from '../lib/gsap';
import { ORDER } from '../config/site';
import { setScrollLocked } from '../lib/scroll';
import { trapFocus } from '../lib/focusTrap';
import { getPrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const SIZES = ['48', '49', '50', '51', '52', '53', '54', '55', '56', '57', '58', '59', '60', 'Je ne sais pas'];
const EMPTY = { nom: '', tel: '', taille: '', message: '' };

/** Construit le texte de la commande (utilisé pour WhatsApp, l'e-mail et le récapitulatif). */
function orderText(ring, f) {
  return [
    `Bonjour, je souhaite commander la bague « ${ring.name} » (${ring.cut}) de WILL YOU? Joaillerie.`,
    `Nom : ${f.nom}`,
    `Téléphone : ${f.tel}`,
    `Taille : ${f.taille}`,
    f.message ? `Message : ${f.message}` : null,
  ]
    .filter(Boolean)
    .join('\n');
}

function orderLink(ring, f) {
  const text = encodeURIComponent(orderText(ring, f));
  if (ORDER.whatsapp) return `https://wa.me/${ORDER.whatsapp}?text=${text}`;
  if (ORDER.email) return `mailto:${ORDER.email}?subject=${encodeURIComponent(`Commande — ${ring.name}`)}&body=${text}`;
  return null;
}

/**
 * Fenêtre de commande : bague choisie + petit formulaire validé.
 * - WhatsApp ou e-mail configuré (ORDER) : l'envoi ouvre le message pré-rempli.
 * - Rien de configuré : récapitulatif de la demande, sans simuler d'envoi.
 * Accessible : role="dialog", focus piégé puis restitué, Échap, clic sur le fond.
 */
export default function OrderModal({ ring, onClose }) {
  const overlay = useRef(null);
  const panel = useRef(null);
  const firstField = useRef(null);
  const opener = useRef(null);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState('form'); // 'form' | 'recap'

  // Ouverture
  useLayoutEffect(() => {
    if (!ring) return undefined;
    opener.current = document.activeElement;
    setForm(EMPTY);
    setErrors({});
    setStep('form');
    setScrollLocked(true);
    const reduced = getPrefersReducedMotion();
    gsap.fromTo(overlay.current, { opacity: 0 }, { opacity: 1, duration: reduced ? 0.15 : 0.45 });
    gsap.fromTo(panel.current, { opacity: 0, y: reduced ? 0 : 18 }, { opacity: 1, y: 0, duration: reduced ? 0.15 : 0.6, ease: 'power2.out' });
    firstField.current?.focus({ preventScroll: true });
    return () => {
      setScrollLocked(false);
      opener.current?.focus?.({ preventScroll: true });
    };
  }, [ring]);

  // Clavier
  useEffect(() => {
    if (!ring) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else trapFocus(e, panel.current);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [ring, onClose]);

  if (!ring) return null;

  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (form.nom.trim().length < 2) er.nom = 'Indiquez votre nom.';
    if (!/^[+\d][\d\s.-]{7,}$/.test(form.tel.trim())) er.tel = 'Indiquez un numéro de téléphone valide.';
    if (!form.taille) er.taille = 'Choisissez une taille.';
    setErrors(er);
    if (Object.keys(er).length) {
      panel.current.querySelector(`[name="${Object.keys(er)[0]}"]`)?.focus();
      return;
    }
    const link = orderLink(ring, form);
    if (link) {
      window.open(link, ORDER.whatsapp ? '_blank' : '_self', 'noopener');
      onClose();
    } else {
      setStep('recap');
      requestAnimationFrame(() => panel.current.querySelector('[data-recap-title]')?.focus());
    }
  };

  const field = 'mt-1 w-full border-b border-[#3B2F26]/30 bg-transparent py-1.5 font-sans text-[0.9rem] font-light text-[#3B2F26] outline-none transition-colors focus:border-[#3B2F26]';
  const label = 'font-sans text-[0.68rem] font-light tracking-[0.16em] text-[#3B2F26]/80';
  const err = 'mt-1 font-sans text-[0.66rem] font-light text-[#9A3B2E]';

  // Rendu directement dans <body> : la fenêtre passe au-dessus de l'en-tête
  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6">
      <div ref={overlay} className="absolute inset-0 bg-[#2B2118]/45 backdrop-blur-[3px]" onClick={onClose} aria-hidden="true" />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="commande-titre"
        className="relative flex w-full max-w-[820px] flex-col overflow-hidden bg-ivoire sm:flex-row"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex h-10 items-center gap-2 bg-ivoire/85 px-3 font-sans text-[0.66rem] font-light tracking-[0.16em] text-[#3B2F26]"
        >
          Fermer
          <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
          </svg>
        </button>

        {/* Bague choisie */}
        <div className="hidden shrink-0 overflow-hidden bg-[#EFE6DA] sm:block sm:w-[40%]">
          <img src={ring.image.src} alt={ring.image.alt} className="h-full w-full object-cover" />
        </div>

        <div className="flex-1 px-6 pb-6 pt-6 sm:px-9 sm:py-8">
          <div className="flex items-center gap-4 pr-20">
            <img src={ring.image.src} alt="" aria-hidden="true" className="h-16 w-14 shrink-0 object-cover sm:hidden" />
            <div>
              <p className="font-sans text-[0.66rem] font-light tracking-[0.18em] text-[#3B2F26]/80">Commander</p>
              <h2 id="commande-titre" className="mt-1 font-manuscrite text-[2.3rem] leading-none text-[#3B2F26] sm:text-[2.5rem]">
                {ring.name}
              </h2>
              <p className="mt-1.5 font-sans text-[0.7rem] font-light tracking-[0.12em] text-[#3B2F26]/75">{ring.cut}</p>
            </div>
          </div>

          {step === 'form' ? (
            <form noValidate onSubmit={submit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="cmd-nom" className={label}>Nom et prénom</label>
                <input ref={firstField} id="cmd-nom" name="nom" autoComplete="name" value={form.nom} onChange={update('nom')}
                  aria-invalid={!!errors.nom} aria-describedby={errors.nom ? 'cmd-nom-err' : undefined} className={field} />
                {errors.nom && <p id="cmd-nom-err" className={err}>{errors.nom}</p>}
              </div>
              <div>
                <label htmlFor="cmd-tel" className={label}>Téléphone</label>
                <input id="cmd-tel" name="tel" type="tel" inputMode="tel" autoComplete="tel" placeholder="+212 6 00 00 00 00"
                  value={form.tel} onChange={update('tel')} aria-invalid={!!errors.tel}
                  aria-describedby={errors.tel ? 'cmd-tel-err' : undefined} className={`${field} placeholder:text-[#3B2F26]/30`} />
                {errors.tel && <p id="cmd-tel-err" className={err}>{errors.tel}</p>}
              </div>
              <div>
                <label htmlFor="cmd-taille" className={label}>Taille de bague</label>
                <select id="cmd-taille" name="taille" value={form.taille} onChange={update('taille')} aria-invalid={!!errors.taille}
                  aria-describedby={errors.taille ? 'cmd-taille-err' : undefined} className={`${field} cursor-pointer`}>
                  <option value="">Choisir…</option>
                  {SIZES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                {errors.taille && <p id="cmd-taille-err" className={err}>{errors.taille}</p>}
              </div>
              <div>
                <label htmlFor="cmd-msg" className={label}>Message (facultatif)</label>
                <textarea id="cmd-msg" name="message" rows="1" value={form.message} onChange={update('message')} className={`${field} resize-none`} />
              </div>
              <button
                type="submit"
                className="!mt-6 inline-flex w-full items-center justify-center bg-[#3B2F26] px-6 py-3 font-sans text-[0.74rem] font-light tracking-[0.18em] text-ivoire transition-colors duration-500 hover:bg-[#2B2118]"
              >
                {ORDER.whatsapp ? 'Envoyer sur WhatsApp' : ORDER.email ? 'Envoyer par e-mail' : 'Valider ma demande'}
              </button>
            </form>
          ) : (
            <div className="mt-5">
              <p data-recap-title tabIndex={-1} className="font-sans text-[0.8rem] font-light tracking-[0.12em] text-[#3B2F26] outline-none">
                Récapitulatif de votre demande
              </p>
              <dl className="mt-4 space-y-2 border-y border-[#3B2F26]/15 py-4 font-sans text-[0.8rem] font-light text-[#3B2F26]">
                {[['Bague', ring.name], ['Nom', form.nom], ['Téléphone', form.tel], ['Taille', form.taille], form.message && ['Message', form.message]]
                  .filter(Boolean)
                  .map(([k, v]) => (
                    <div key={k} className="flex gap-4">
                      <dt className="w-24 shrink-0 text-[#3B2F26]/60">{k}</dt>
                      <dd className="min-w-0 break-words">{v}</dd>
                    </div>
                  ))}
              </dl>
              <p className="mt-4 font-sans text-[0.7rem] font-light leading-relaxed tracking-[0.06em] text-[#3B2F26]/70">
                {ORDER.pending}
              </p>
              <div className="mt-6 flex gap-3">
                <button type="button" onClick={() => setStep('form')}
                  className="flex-1 border border-[#3B2F26]/40 px-4 py-2.5 font-sans text-[0.7rem] font-light tracking-[0.16em] text-[#3B2F26] hover:border-[#3B2F26]">
                  Modifier
                </button>
                <button type="button" onClick={onClose}
                  className="flex-1 bg-[#3B2F26] px-4 py-2.5 font-sans text-[0.7rem] font-light tracking-[0.16em] text-ivoire hover:bg-[#2B2118]">
                  Terminer
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
