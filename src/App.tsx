/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { ScrollVideoHero } from './components/ScrollVideoHero';
import { ParticleCanvas } from './components/ParticleCanvas';
import { Navbar } from './components/Navbar';
import { GaneshaWelcomeModal } from './components/GaneshaWelcomeModal';
import { CountdownTimer } from './components/CountdownTimer';
import { StorySection } from './components/StorySection';
import { VenueMapSection } from './components/VenueMapSection';
import { Sparkles, MapPin } from 'lucide-react';
import { StoryChapter } from './utils/weddingUtils';

const HERO_REVEAL_DELAY_MS = 1500;
const HERO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const heroContainerVariants = {
  hidden: {
    opacity: 0,
    y: 44,
    transition: { duration: 0 }
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: HERO_EASE,
      staggerChildren: 0.1
    }
  }
};

const heroItemVariants = {
  hidden: {
    opacity: 0,
    y: 48,
    transition: { duration: 0 }
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: HERO_EASE
    }
  }
};

export default function App() {
  // Opening traditional Ganesha welcome modal (supports ?autostart=1 for automated verification)
  const [showGanesha, setShowGanesha] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return false;
      }
    }
    return true;
  });

  // Keep hero text hidden on open so only the background appears for 1.5s before rising bottom-to-top
  const [heroRevealed, setHeroRevealed] = useState(false);

  useEffect(() => {
    if (showGanesha) {
      if (typeof window === 'undefined' || window.scrollY < 120) {
        setHeroRevealed(false);
      }
      return;
    }

    const timer = window.setTimeout(() => {
      setHeroRevealed(true);
    }, HERO_REVEAL_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [showGanesha]);

  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const handleScrollProgress = useCallback((progress: number, _chapter: StoryChapter) => {
    if (progressBarRef.current) {
      const clamped = Math.min(1, Math.max(0, progress));
      progressBarRef.current.style.transform = `scaleX(${clamped.toFixed(4)})`;
    }
  }, []);

  const handleShowerBlessings = () => {
    try {
      confetti({
        particleCount: 100,
        spread: 95,
        origin: { y: 0.6 },
        colors: ['#FFFFFF', '#7A0E1E', '#F6D365', '#C99B3B', '#FEF3C7'],
        shapes: ['circle'],
        scalar: 1.2
      });
    } catch {
      // noop
    }
  };

  const handleChapterJump = (targetId: string) => {
    if (targetId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-[100svh] text-white selection:bg-white/25 selection:text-white">
      {/* 1. Silent Full-Screen Scroll-Driven Temple Storytelling Video */}
      <ScrollVideoHero onScrollProgress={handleScrollProgress} />

      {/* 2. Floating Sacred Embers & Petals */}
      <ParticleCanvas />

      {/* 3. Mobile-Adaptive Traditional Welcome Modal */}
      <GaneshaWelcomeModal
        isOpen={showGanesha}
        onClose={() => setShowGanesha(false)}
      />

      {/* 4. Ultra-Transparent Apple Glass Sticky Top Bar */}
      <Navbar onOpenGanesha={() => setShowGanesha(true)} />

      {/* 5. Hairline Scroll Story Progress Indicator (GPU-composited, zero scroll re-renders) */}
      <div
        className="fixed top-14 left-0 right-0 h-[2px] bg-white/15 z-30 pointer-events-none"
        aria-hidden="true"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#7A0E1E] via-[#F6D365] to-white will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Main Scrollable Storytelling Journey */}
      <main
        id="top"
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8 pb-0 space-y-12 sm:space-y-16"
      >
        {/* CHAPTER 01: TEMPLE DAWN — Opening Hero Proclamation (rises bottom-to-top after 1.5s) */}
        <section
          data-testid="hero-section"
          data-hero-revealed={heroRevealed ? 'true' : 'false'}
          className="text-center min-h-[calc(100svh-5rem)] flex flex-col justify-center items-center gap-5 sm:gap-7 py-4 sm:py-8"
        >
          <motion.div
            initial="hidden"
            animate={heroRevealed ? 'visible' : 'hidden'}
            variants={heroContainerVariants}
            className={`w-full flex flex-col items-center will-change-transform ${
              heroRevealed ? '' : 'pointer-events-none select-none'
            }`}
          >
            {/* Traditional Invocations */}
            <motion.div
              variants={heroItemVariants}
              className="flex items-center justify-center gap-2 sm:gap-3 mb-3 max-w-full px-2"
            >
              <span className="font-tamil font-bold text-sm sm:text-base gold-accent shrink-0">உ</span>
              <span className="w-4 sm:w-8 h-[1px] bg-gradient-to-r from-transparent via-[#F6D365] to-transparent shrink-0" />
              <span className="text-[11px] sm:text-xs font-tamil font-bold text-white apple-text-shadow-strong text-center leading-snug">
                ஸ்ரீ இராமலிங்க சௌடேஸ்வரி அம்மன் துணை
              </span>
              <span className="w-4 sm:w-8 h-[1px] bg-gradient-to-r from-transparent via-[#F6D365] to-transparent shrink-0" />
              <span className="font-tamil font-bold text-sm sm:text-base gold-accent shrink-0">உ</span>
            </motion.div>

            {/* Fluid Hero Headline — Groom & Bride Names in Temple Gold, weds in Crisp White */}
            <motion.h1
              variants={heroItemVariants}
              className="text-[clamp(1.9rem,9.5vw,5rem)] leading-[1.08] font-cinzel font-bold tracking-tight max-w-3xl text-balance px-1"
            >
              <span className="block gold-name-highlight">S. Jayapradeep</span>
              <span className="block my-1.5 sm:my-2 text-[clamp(1.05rem,3.5vw,1.8rem)] text-white font-serif italic font-normal apple-text-shadow-strong">
                weds
              </span>
              <span className="block gold-name-highlight">D. Sankarii</span>
            </motion.h1>

            <motion.p
              variants={heroItemVariants}
              className="text-xs sm:text-sm md:text-base text-white max-w-xl mx-auto mt-4 sm:mt-5 leading-relaxed font-outfit apple-text-shadow px-1"
            >
              With the divine grace of Lord Vinayagar and revered family deities, we cordially invite your esteemed presence and heartfelt blessings to our sacred wedding ceremony.
            </motion.p>

            {/* Venue Quick Link */}
            <motion.a
              variants={heroItemVariants}
              href="#venue-location"
              onClick={(e) => {
                e.preventDefault();
                handleChapterJump('venue-location');
              }}
              className="inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 min-h-[44px] max-w-full px-3 sm:px-4 py-2 text-xs sm:text-sm font-cinzel transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D365]/80 rounded-2xl text-center"
            >
              <span className="inline-flex items-center justify-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#F6D365] shrink-0 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]" aria-hidden="true" />
                <strong className="maroon-highlight font-bold underline decoration-[#F6D365]/70 underline-offset-4 group-hover:decoration-[#F6D365]">
                  Vysya Mahal
                </strong>
              </span>
              <span className="hidden sm:inline text-[#F6D365] apple-text-shadow" aria-hidden="true">·</span>
              <span className="text-white apple-text-shadow underline decoration-[#F6D365]/60 underline-offset-4 group-hover:decoration-[#F6D365]">
                Military Rd, Ammapet, Salem
              </span>
            </motion.a>
          </motion.div>
        </section>

        {/* LIVE AUSPICIOUS COUNTDOWN */}
        <section id="countdown-section" className="scroll-mt-20 sm:scroll-mt-24 max-w-4xl mx-auto">
          <CountdownTimer />
        </section>

        {/* CEREMONY (SUBHA MUHURTHAM) & GRAND RECEPTION */}
        <StorySection onShowerBlessings={handleShowerBlessings} />

        {/* FAMILY SOLICITATION SECTION — 100% Transparent Apple Glass */}
        <section
          id="blessings"
          className="scroll-mt-20 sm:scroll-mt-24 max-w-4xl mx-auto rounded-[24px] sm:rounded-[28px] p-4 min-[375px]:p-5 sm:p-10 apple-glass-card text-center overflow-hidden"
        >
          <div className="max-w-2xl mx-auto space-y-4 sm:space-y-5">
            <div className="flex items-center justify-center gap-2 gold-accent font-tamil text-xs sm:text-sm">
              <span className="w-6 sm:w-8 h-[1px] bg-gradient-to-r from-transparent to-[#F6D365]/80 shrink-0" />
              <span className="font-semibold">அன்பான அழைப்பு</span>
              <span className="w-6 sm:w-8 h-[1px] bg-gradient-to-l from-transparent to-[#F6D365]/80 shrink-0" />
            </div>

            <h2 className="text-[clamp(1.2rem,4.6vw,2rem)] font-cinzel font-bold maroon-highlight-strong text-balance leading-snug">
              Solicited With Warm Hospitality
            </h2>

            <div className="rounded-2xl py-4 px-3.5 sm:px-6 apple-glass-sub space-y-2">
              <div className="font-cinzel font-bold gold-name-highlight tracking-wide space-y-1">
                <p className="text-[11px] sm:text-sm uppercase tracking-[0.2em]">
                  Solicited by
                </p>
                <p className="whitespace-nowrap text-[clamp(0.62rem,3.15vw,1.125rem)] tracking-tight leading-snug">
                  N. Dhanabalan &amp; D. Padmini
                </p>
                <div className="hospitality-contacts pb-2">
                  <p><a href="tel:+919443948158" className="hover:underline">Dhanabalan - 9443948158</a></p>
                  <p><a href="tel:+918667794170" className="hover:underline">Venkatesh - 8667794170</a></p>
                </div>
                <p className="whitespace-nowrap text-[clamp(0.62rem,3.15vw,1.125rem)] tracking-tight leading-snug">
                  S. Saravanan &amp; S. Hemalatha
                </p>
              </div>
              <div className="hospitality-contacts border-t border-[#F6D365]/20 pt-2">
                <p className="gold-accent font-cinzel font-bold uppercase tracking-[0.16em] text-xs sm:text-sm">
                  Contact details
                </p>
                <p><a href="tel:+919488421110" className="hover:underline">Saravanan - 9488421110</a></p>
                <p><a href="tel:+918072950540" className="hover:underline">Jaya Pradeep - 8072950540</a></p>
              </div>
              <p className="text-xs sm:text-sm text-white/95 font-outfit pt-1 border-t border-[#F6D365]/20 apple-text-shadow text-balance">
                With love and greetings
              </p>
            </div>

            <p className="text-xs sm:text-sm text-white font-tamil leading-relaxed pt-0.5 apple-text-shadow px-1">
              தாங்கள் வருகை தந்து மணமக்களை வாழ்த்தி, திருமண விழாவினை சிறப்பிக்குமாறு அன்புடன் அழைக்கின்றோம்.
            </p>

            <div className="pt-1 w-full max-w-sm sm:max-w-none mx-auto">
              <button
                type="button"
                onClick={handleShowerBlessings}
                className="w-full sm:w-auto max-w-full min-w-0 min-h-[46px] inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 rounded-full bg-white/92 hover:bg-white border border-[#F6D365]/85 text-[#7A0E1E] font-cinzel font-bold text-[11px] min-[375px]:text-xs tracking-wide cursor-pointer text-center leading-snug shadow-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D365]"
              >
                <Sparkles className="w-4 h-4 text-[#B45309] shrink-0" aria-hidden="true" />
                <span>
                  Send Divine Blessings (<span className="font-tamil">வாழ்த்துக</span>)
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* VENUE & DIRECTIONS */}
        <VenueMapSection />

        {/* Unobstructed Open Window to View the Background Finale Artwork (Top through Couple Names) */}
        <div
          aria-hidden="true"
          className="h-[80svh] sm:h-[82svh] w-full pointer-events-none select-none"
        />
      </main>

      {/* Ultra-Transparent Apple Frosted Footer */}
      <footer className="relative z-10 border-t border-[#F6D365]/25 apple-glass-bar py-5 sm:py-6 px-4 sm:px-6 pb-[calc(1.25rem+env(safe-area-inset-bottom))] text-center">
        <div className="max-w-4xl mx-auto space-y-1.5">
          <div className="flex items-center justify-center gap-3 gold-accent">
            <span className="w-10 sm:w-14 h-[1px] bg-gradient-to-r from-transparent to-[#F6D365]/70" />
            <span className="text-xs sm:text-sm font-tamil font-semibold">மங்கலம் உண்டாகுக</span>
            <span className="w-10 sm:w-14 h-[1px] bg-gradient-to-l from-transparent to-[#F6D365]/70" />
          </div>

          <h3 className="text-base sm:text-lg font-cinzel font-bold">
            <span className="gold-name-highlight">S. Jayapradeep</span>{' '}
            <span className="text-white font-serif italic font-normal apple-text-shadow">&amp;</span>{' '}
            <span className="gold-name-highlight">D. Sankarii</span>
          </h3>

          <div className="text-xs text-white/95 max-w-lg mx-auto font-outfit leading-relaxed apple-text-shadow">
            <p className="font-semibold text-white">Solicited by:</p>
            <p className="font-semibold text-white whitespace-nowrap text-[clamp(0.58rem,2.8vw,0.75rem)]">
              N. Dhanabalan &amp; D. Padmini
            </p>
            <p className="font-semibold text-white whitespace-nowrap text-[clamp(0.58rem,2.8vw,0.75rem)]">
              S. Saravanan &amp; S. Hemalatha
            </p>
            <p className="text-white/90">
              With love and greetings
            </p>
          </div>

          <p className="pt-1 text-[11px] gold-accent font-cinzel font-semibold">
            February 7 &amp; 8, 2027
          </p>
        </div>
      </footer>
    </div>
  );
}
