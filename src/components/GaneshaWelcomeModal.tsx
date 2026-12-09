import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';

interface GaneshaWelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GaneshaWelcomeModal: React.FC<GaneshaWelcomeModalProps> = ({ isOpen, onClose }) => {
  // Lock background scroll while welcome window is open and allow Escape to dismiss
  useEffect(() => {
    if (!isOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleOpenInvitation = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#FFFFFF', '#7A0E1E', '#F6D365', '#C99B3B', '#FEF3C7'],
        shapes: ['circle'],
        scalar: 1.15
      });
    } catch {
      // Fallback
    }
    onClose();
  };

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 w-full h-[100dvh] flex items-center justify-center bg-[#FAF2DC] overflow-hidden select-none"
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-title"
        >
          {/* Seamless Full-Viewport Parchment Ambient Layer (matches paper grain across every aspect ratio with zero sidebars) */}
          <img
            src="/assets/aistudio/welcome_full.jpg"
            alt=""
            aria-hidden="true"
            decoding="async"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover scale-125 blur-3xl opacity-55 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#FAF2DC]/72 pointer-events-none"
          />

          {/* MOBILE PORTRAIT LAYOUT (< sm & portrait): 100% full screen width edge-to-edge — ZERO shrinking, ZERO side margins, ZERO cropping */}
          <div className="sm:hidden landscape:hidden relative z-10 w-full h-full overflow-hidden">
            {/* Top Hanging Lotus Garlands & Brass Lamps — 100% full width flush at top */}
            <img
              src="/assets/aistudio/welcome_top.jpg"
              alt=""
              aria-hidden="true"
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="absolute top-0 inset-x-0 w-full h-auto block pointer-events-none welcome-top-feather z-[1]"
            />

            {/* Bottom Temple Gopuram, Framing Lotuses & Kalyanam Deities — 100% full width flush at bottom */}
            <img
              src="/assets/aistudio/welcome_bottom.jpg"
              alt="Traditional South Indian Kalyanam temple and divine wedding artwork"
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="absolute bottom-0 inset-x-0 w-full h-auto block pointer-events-none welcome-bottom-feather z-[1]"
            />

            {/* Center Invitation Overlay mathematically pinned to the exact clear parchment window between garlands (47vw) & gopuram (75vw) and inside the side lotuses (13vw) */}
            <div className="absolute top-[47vw] bottom-[75vw] left-[13vw] right-[13vw] flex flex-col items-center justify-center text-center z-10">
              <div className="w-full space-y-[clamp(0.3rem,1.1svh,0.65rem)]">
                <div className="flex items-center justify-center gap-1 text-[#7A0E1E]">
                  <span className="font-tamil font-bold text-[clamp(0.65rem,2.8vw,0.8rem)] text-[#9A6B16] shrink-0">உ</span>
                  <span className="w-2.5 h-[1px] bg-gradient-to-r from-transparent via-[#C99B3B] to-transparent shrink-0" />
                  <span className="font-tamil font-bold text-[clamp(0.56rem,2.4vw,0.72rem)] leading-snug text-center">
                    ஸ்ரீ இராமலிங்க சௌடேஸ்வரி அம்மன் துணை
                  </span>
                  <span className="w-2.5 h-[1px] bg-gradient-to-r from-transparent via-[#C99B3B] to-transparent shrink-0" />
                  <span className="font-tamil font-bold text-[clamp(0.65rem,2.8vw,0.8rem)] text-[#9A6B16] shrink-0">உ</span>
                </div>

                <div className="py-[clamp(0.35rem,1svh,0.55rem)] px-2.5 rounded-2xl bg-white/55 backdrop-blur-md border border-[#C99B3B]/60 shadow-[0_6px_20px_rgba(122,14,30,0.08),inset_0_1px_0_rgba(255,255,255,0.85)]">
                  <span className="text-[clamp(0.5rem,2.2vw,0.62rem)] font-cinzel uppercase tracking-[0.18em] text-[#9A6B16] font-bold block mb-0.5">
                    Wedding Invitation
                  </span>
                  <h2
                    id="welcome-title"
                    className="text-[clamp(0.75rem,3.4vw,1.08rem)] font-cinzel font-bold text-[#7A0E1E] tracking-wide leading-tight flex flex-wrap items-center justify-center gap-x-1 text-balance"
                  >
                    <span className="whitespace-nowrap">S. Jayapradeep</span>
                    <span className="text-[clamp(0.68rem,3vw,0.9rem)] font-serif italic text-[#9A6B16]">&amp;</span>
                    <span className="whitespace-nowrap">D. Sankarii</span>
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={handleOpenInvitation}
                  className="w-full min-h-[38px] min-[360px]:min-h-[42px] py-2 px-4 rounded-full font-cinzel font-bold text-[clamp(0.62rem,2.8vw,0.75rem)] tracking-[0.15em] uppercase text-white bg-gradient-to-r from-[#680B19] via-[#7A0E1E] to-[#680B19] active:scale-[0.98] border border-[#F6D365]/85 shadow-[0_8px_20px_rgba(122,14,30,0.28)] transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A0E1E]"
                >
                  Open Invitation
                </button>

                <p className="text-[clamp(0.56rem,2.4vw,0.7rem)] text-[#7A0E1E] font-tamil font-semibold leading-snug">
                  மங்கல இசை முழங்க உங்களை அன்போடு அழைக்கின்றோம்
                </p>
              </div>
            </div>
          </div>

          {/* TABLET, LANDSCAPE & DESKTOP LAYOUT (>= sm or landscape): Full-height uncropped seamless scroll blending edge-to-edge with zero dark sidebars */}
          <div className="hidden sm:flex landscape:flex relative z-10 w-full h-full items-center justify-center overflow-hidden">
            <div
              className="relative h-full max-w-full flex items-center justify-center"
              style={{ aspectRatio: '941 / 1672' }}
            >
              <img
                src="/assets/aistudio/welcome_full.jpg"
                alt="Traditional South Indian Wedding Invitation Artwork"
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain welcome-side-feather pointer-events-none"
              />

              {/* Centered Invitation Overlay neatly tucked inside the open parchment window */}
              <div className="absolute inset-x-0 top-[26.5%] bottom-[43.5%] flex flex-col items-center justify-center px-[13%] text-center z-10">
                <div className="w-full max-w-[310px] space-y-2 md:space-y-3">
                  <div className="flex items-center justify-center gap-1.5 text-[#7A0E1E]">
                    <span className="font-tamil font-bold text-xs md:text-sm text-[#9A6B16] shrink-0">உ</span>
                    <span className="w-3.5 md:w-4 h-[1px] bg-gradient-to-r from-transparent via-[#C99B3B] to-transparent shrink-0" />
                    <span className="font-tamil font-bold text-[10px] md:text-[11px] leading-snug text-center">
                      ஸ்ரீ இராமலிங்க சௌடேஸ்வரி அம்மன் துணை
                    </span>
                    <span className="w-3.5 md:w-4 h-[1px] bg-gradient-to-r from-transparent via-[#C99B3B] to-transparent shrink-0" />
                    <span className="font-tamil font-bold text-xs md:text-sm text-[#9A6B16] shrink-0">உ</span>
                  </div>

                  <div className="py-2 md:py-2.5 px-3.5 md:px-4 rounded-2xl bg-white/55 backdrop-blur-md border border-[#C99B3B]/60 shadow-[0_8px_24px_rgba(122,14,30,0.08),inset_0_1px_0_rgba(255,255,255,0.85)]">
                    <span className="text-[9.5px] md:text-[10px] font-cinzel uppercase tracking-[0.2em] text-[#9A6B16] font-bold block mb-0.5">
                      Wedding Invitation
                    </span>
                    <h2
                      id="welcome-title-desktop"
                      className="text-[clamp(0.85rem,1.9vh,1.2rem)] font-cinzel font-bold text-[#7A0E1E] tracking-wide leading-tight flex flex-wrap items-center justify-center gap-x-1.5 text-balance"
                    >
                      <span className="whitespace-nowrap">S. Jayapradeep</span>
                      <span className="text-sm font-serif italic text-[#9A6B16]">&amp;</span>
                      <span className="whitespace-nowrap">D. Sankarii</span>
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={handleOpenInvitation}
                    className="w-full min-h-[40px] md:min-h-[44px] py-2 md:py-3 px-5 rounded-full font-cinzel font-bold text-[11px] md:text-xs tracking-[0.16em] uppercase text-white bg-gradient-to-r from-[#680B19] via-[#7A0E1E] to-[#680B19] hover:from-[#7A0E1E] hover:via-[#8E1426] hover:to-[#7A0E1E] border border-[#F6D365]/85 shadow-[0_10px_24px_rgba(122,14,30,0.28)] transition-all cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A0E1E]"
                  >
                    Open Invitation
                  </button>

                  <p className="text-[10px] md:text-[11px] text-[#7A0E1E] font-tamil font-semibold leading-snug">
                    மங்கல இசை முழங்க உங்களை அன்போடு அழைக்கின்றோம்
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
