import React from 'react';
import { InteractiveCard } from './InteractiveCard';
import { Clock, Sparkles } from 'lucide-react';
import { WEDDING_EVENTS } from '../utils/weddingUtils';

interface StorySectionProps {
  onShowerBlessings?: () => void;
}

export const StorySection: React.FC<StorySectionProps> = ({ onShowerBlessings }) => {
  const [reception, muhurtham, engagement] = WEDDING_EVENTS;

  return (
    <div className="w-full space-y-10 sm:space-y-16">
      {/* SECTION 1: Engagement Ceremony */}
      <section id="engagement" className="scroll-mt-20 sm:scroll-mt-24">
        <div className="max-w-4xl mx-auto">
          <InteractiveCard>
            <div className="p-4 min-[375px]:p-5 sm:p-8 lg:p-10 rounded-[24px] sm:rounded-[28px] apple-glass-card overflow-hidden">
              <div className="flex flex-col sm:flex-row items-center sm:justify-between text-center sm:text-left gap-1 sm:gap-2 pb-4 mb-5 sm:mb-6 border-b border-[#F6D365]/25 text-xs">
                <span className="font-cinzel font-semibold tracking-wider gold-accent">A Joyful Beginning</span>
                <span className="font-tamil text-white/95 font-medium apple-text-shadow">நிச்சயதார்த்தம் · Engagement</span>
              </div>
              <div className="text-center mb-6">
                <h2 className="text-[clamp(1.25rem,4.5vw,2.1rem)] font-cinzel font-bold text-balance maroon-highlight-strong leading-snug">Engagement Ceremony</h2>
                <p className="text-xs sm:text-sm text-white/95 max-w-xl mx-auto mt-2.5 leading-relaxed apple-text-shadow">
                  Join us as our families come together to celebrate this beautiful promise of a lifetime.
                </p>
              </div>
              <div className="rounded-2xl p-4 apple-glass-sub my-5 sm:my-6 max-w-md mx-auto text-center">
                <div className="text-[11px] sm:text-xs gold-accent font-cinzel font-semibold uppercase tracking-wider">Engagement Date</div>
                <div className="text-sm sm:text-base font-cinzel font-bold maroon-highlight mt-1">{engagement.dateStr}</div>
                <div className="text-xs text-white/90 mt-1 flex items-center justify-center gap-1.5 apple-text-shadow">
                  <Clock className="w-3.5 h-3.5 text-[#F6D365] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{engagement.time}</span>
                </div>
              </div>
            </div>
          </InteractiveCard>
        </div>

        {/* Warm welcome message */}
        <div className="mt-8 sm:mt-10 h-[clamp(250px,70vw,360px)] w-full flex flex-col items-center justify-center text-center">
          <p className="font-cinzel font-bold text-white text-[clamp(1.55rem,7.5vw,3rem)] leading-[1.15] tracking-[0.08em] apple-text-shadow-strong">
            <span className="block whitespace-nowrap">WE</span>
            <span className="block whitespace-nowrap">WELCOME YOU ALL</span>
            <span className="block whitespace-nowrap">GLADLY</span>
          </p>
        </div>
      </section>

      {/* SECTION 2: The Grand Reception */}
      <section id="reception" className="scroll-mt-20 sm:scroll-mt-24">
        <div className="max-w-4xl mx-auto">
          <InteractiveCard>
            <div className="p-4 min-[375px]:p-5 sm:p-8 lg:p-10 rounded-[24px] sm:rounded-[28px] apple-glass-card overflow-hidden">
              {/* Structured Bilingual Editorial Kicker */}
              <div className="flex flex-col sm:flex-row items-center sm:justify-between text-center sm:text-left gap-1 sm:gap-2 pb-4 mb-5 sm:mb-6 border-b border-[#F6D365]/25 text-xs">
                <span className="font-cinzel font-semibold tracking-wider gold-accent">
                  Eve of Celebration
                </span>
                <span className="font-tamil text-white/95 font-medium apple-text-shadow">
                  திருமண வரவேற்பு
                </span>
              </div>

              {/* Reception Content */}
              <div className="text-center mb-6">
                <h2 className="text-[clamp(1.25rem,4.5vw,2.1rem)] font-cinzel font-bold text-balance maroon-highlight-strong leading-snug">
                  The Grand Wedding Reception
                </h2>
                <p className="text-xs sm:text-sm text-white/95 max-w-xl mx-auto mt-2.5 leading-relaxed apple-text-shadow">
                  Join us for an evening of joyous felicitations, musical celebration, and authentic Salem culinary feast as we celebrate the union of Jayapradeep &amp; Sankarii.
                </p>
              </div>

              {/* Structured Glass Date & Time Tile */}
              <div className="rounded-2xl p-4 apple-glass-sub my-5 sm:my-6 max-w-md mx-auto text-center">
                <div className="text-[11px] sm:text-xs gold-accent font-cinzel font-semibold uppercase tracking-wider">
                  Reception Date
                </div>
                <div className="text-sm sm:text-base font-cinzel font-bold maroon-highlight mt-1">
                  {reception.dateStr}
                </div>
                <div className="text-xs text-white/90 mt-1 flex items-center justify-center gap-1.5 apple-text-shadow">
                  <Clock className="w-3.5 h-3.5 text-[#F6D365] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{reception.time}</span>
                </div>
              </div>

            </div>
          </InteractiveCard>
        </div>
      </section>

      {/* SECTION 3: Sacred Wedding Ceremony (Holy Muhurtham) */}
      <section id="holy-muhurtham" className="scroll-mt-20 sm:scroll-mt-24">
        <div className="max-w-4xl mx-auto">
          <InteractiveCard>
            <div className="p-4 min-[375px]:p-5 sm:p-8 lg:p-10 rounded-[24px] sm:rounded-[28px] apple-glass-card overflow-hidden">
              {/* Structured Bilingual Editorial Kicker */}
              <div className="flex flex-col sm:flex-row items-center sm:justify-between text-center sm:text-left gap-1 sm:gap-2 pb-4 mb-5 sm:mb-6 border-b border-[#F6D365]/25 text-xs">
                <span className="font-cinzel font-semibold tracking-wider gold-accent">
                  Subha Muhurtham Ritual
                </span>
                <span className="font-tamil text-white/95 font-medium apple-text-shadow">
                  மாங்கல்ய தாரணம் · அக்னி சாட்சி
                </span>
              </div>

              {/* Ceremony Title & Couple */}
              <div className="text-center mb-6">
                <h2 className="text-[clamp(1.25rem,5.4vw,2.35rem)] leading-[1.2] font-cinzel font-bold tracking-tight">
                  <span className="block">
                    <span className="gold-name-highlight">S. Jayapradeep</span>
                    <span className="text-sm sm:text-xl font-serif italic text-white apple-text-shadow ml-1.5 sm:ml-2">&amp;</span>
                  </span>
                  <span className="block mt-1 gold-name-highlight">D. Sankarii</span>
                </h2>
                <p className="text-xs sm:text-sm text-white/95 max-w-xl mx-auto mt-3 leading-relaxed apple-text-shadow">
                  Before the sacred Agni fire with divine blessings, taking the sacred vows of eternal harmony and companionship.
                </p>
              </div>

              {/* Structured Symmetric Metadata Tiles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-5 sm:my-6 max-w-2xl mx-auto">
                <div className="rounded-2xl p-3.5 sm:p-4 apple-glass-sub text-center flex flex-col items-center justify-center min-w-0">
                  <div className="text-[11px] sm:text-xs gold-accent font-cinzel font-semibold uppercase tracking-wider">
                    Date
                  </div>
                  <div className="text-sm sm:text-base font-cinzel font-bold maroon-highlight mt-1">
                    {muhurtham.dateStr}
                  </div>
                  <div className="text-xs text-white/90 font-tamil mt-0.5 apple-text-shadow">
                    பிப்ரவரி 8, திங்கள்
                  </div>
                </div>

                <div className="rounded-2xl p-3.5 sm:p-4 apple-glass-sub text-center flex flex-col items-center justify-center min-w-0">
                  <div className="text-[11px] sm:text-xs gold-accent font-cinzel font-semibold uppercase tracking-wider">
                    Muhurtham Time
                  </div>
                  <div className="text-sm sm:text-base font-cinzel font-bold maroon-highlight mt-1 tabular-nums">
                    6:00 AM – 7:15 AM
                  </div>
                  <div className="text-xs text-white/90 mt-0.5 apple-text-shadow">
                    Auspicious Dawn
                  </div>
                </div>
              </div>

              {/* Properly Aligned Responsive Capsule Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg mx-auto pt-1">
                {onShowerBlessings && (
                  <button
                    type="button"
                    onClick={onShowerBlessings}
                    className="w-full min-w-0 max-w-full min-h-[46px] px-4 py-2.5 bg-white/92 hover:bg-white border border-[#F6D365]/80 rounded-full text-[#7A0E1E] font-cinzel font-bold text-[11px] min-[375px]:text-xs tracking-wide flex items-center justify-center gap-2 cursor-pointer text-center leading-snug shadow-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D365]"
                  >
                    <Sparkles className="w-4 h-4 text-[#B45309] shrink-0" aria-hidden="true" />
                    <span>
                      Shower Blessings (<span className="font-tamil">அட்சதை</span>)
                    </span>
                  </button>
                )}

              </div>
            </div>
          </InteractiveCard>
        </div>
      </section>
    </div>
  );
};
