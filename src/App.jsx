import { useCallback, useEffect, useState } from 'react';
import { INTRO } from './config/site';
import { setScrollLocked } from './lib/scroll';
import { ScrollTrigger } from './lib/gsap';
import IntroScreen from './components/IntroScreen';
import Header from './components/Header';
import StoryHorizontal from './components/StoryHorizontal';
import MomentSection from './components/MomentSection';
import CollectionCards from './components/CollectionCards';
import PackagingSection from './components/PackagingSection';
import Footer from './components/Footer';

function introAlreadySeen() {
  if (INTRO.everyVisit) return false;
  try {
    return sessionStorage.getItem(INTRO.sessionKey) === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const [showIntro, setShowIntro] = useState(() => !introAlreadySeen());
  const [entered, setEntered] = useState(() => introAlreadySeen());

  useEffect(() => {
    if (!showIntro) return undefined;
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    setScrollLocked(true);
    return () => setScrollLocked(false);
  }, [showIntro]);

  const handleEnter = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO.sessionKey, '1');
    } catch {
      /* ignore */
    }
    setEntered(true);
  }, []);

  const handleIntroDone = useCallback(() => {
    setShowIntro(false);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  return (
    <>
      <a
        href="#collection"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-ivoire focus:px-4 focus:py-2 focus:text-sm"
      >
        Aller à la collection
      </a>

      {showIntro && <IntroScreen onEnter={handleEnter} onDone={handleIntroDone} />}

      <Header visible={entered} />

      <main id="top" className="pt-14 md:pt-16">
        <h1 className="sr-only">WILL YOU? Joaillerie — bagues en diamant</h1>
        <StoryHorizontal active={entered} />
        <MomentSection />
        <CollectionCards />
        <PackagingSection />
      </main>

      <Footer />
    </>
  );
}
