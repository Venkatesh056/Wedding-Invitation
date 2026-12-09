import React, { useState, useEffect } from 'react';
import {
  calculateCountdown,
  WEDDING_EVENTS
} from '../utils/weddingUtils';

export const CountdownTimer: React.FC = () => {
  const [activeEventIndex, setActiveEventIndex] = useState<number>(1);
  const activeEvent = WEDDING_EVENTS[activeEventIndex];

  const [countdown, setCountdown] = useState(() => calculateCountdown(activeEvent.isoDate));

  useEffect(() => {
    setCountdown(calculateCountdown(activeEvent.isoDate));
    const timer = setInterval(() => {
      setCountdown(calculateCountdown(activeEvent.isoDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [activeEvent.isoDate]);

  const timeUnits = [
    { label: 'Days', tamil: 'நாட்கள்', value: countdown.days },
    { label: 'Hours', tamil: 'மணிகள்', value: countdown.hours },
    { label: 'Minutes', tamil: 'நிமிடங்கள்', value: countdown.minutes },
    { label: 'Seconds', tamil: 'வினாடிகள்', value: countdown.seconds }
  ];

  return (
    <div className="w-full rounded-[24px] sm:rounded-[28px] p-4 sm:p-8 text-center apple-glass-card overflow-hidden">
      {/* Minimalist Apple Segmented Control — Ceremony on line 1, Date & Month on line 2 */}
      <div
        role="tablist"
        aria-label="Choose ceremony countdown"
        className="grid grid-cols-2 gap-1.5 p-1.5 rounded-[22px] sm:rounded-full w-full max-w-sm mx-auto mb-5 sm:mb-6 apple-glass-sub"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeEventIndex === 1}
          onClick={() => setActiveEventIndex(1)}
          className={`min-w-0 min-h-[48px] py-2 px-2 sm:px-4 font-cinzel font-bold rounded-[16px] sm:rounded-full transition-all flex flex-col items-center justify-center leading-tight cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D365]/80 ${
            activeEventIndex === 1
              ? 'bg-white/92 text-[#7A0E1E] border border-[#F6D365]/80 shadow-sm'
              : 'text-white/95 hover:text-[#F6D365] apple-text-shadow'
          }`}
        >
          <span className="block text-[11px] min-[375px]:text-xs sm:text-sm tracking-wide">
            Muhurtham
          </span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeEventIndex === 0}
          onClick={() => setActiveEventIndex(0)}
          className={`min-w-0 min-h-[48px] py-2 px-2 sm:px-4 font-cinzel font-bold rounded-[16px] sm:rounded-full transition-all flex flex-col items-center justify-center leading-tight cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D365]/80 ${
            activeEventIndex === 0
              ? 'bg-white/92 text-[#7A0E1E] border border-[#F6D365]/80 shadow-sm'
              : 'text-white/95 hover:text-[#F6D365] apple-text-shadow'
          }`}
        >
          <span className="block text-[11px] min-[375px]:text-xs sm:text-sm tracking-wide">
            Reception
          </span>
        </button>
      </div>

      <div className="mb-5 space-y-1.5">
        <p className="text-xs tracking-wider gold-accent font-semibold font-tamil">
          {activeEvent.tamilTitle}
        </p>
        <h2 className="text-[clamp(1.15rem,5vw,1.6rem)] font-cinzel font-bold maroon-highlight-strong text-balance leading-snug">
          {activeEvent.title}
        </h2>
      </div>

      {/* Ultra-Transparent Glass Countdown Tiles */}
      <div className="grid grid-cols-4 gap-1.5 min-[375px]:gap-2 sm:gap-3.5 max-w-lg mx-auto my-5 sm:my-6">
        {timeUnits.map((unit) => (
          <div
            key={unit.label}
            className="min-w-0 rounded-2xl py-2.5 px-1 min-[375px]:py-3 min-[375px]:px-1.5 sm:p-4 flex flex-col items-center justify-center apple-glass-sub"
          >
            <span className="text-[clamp(1.15rem,5.2vw,2.25rem)] font-bold font-mono tabular-nums maroon-highlight-strong leading-none">
              {String(unit.value).padStart(2, '0')}
            </span>
            <span className="text-[8.5px] min-[360px]:text-[9.5px] min-[400px]:text-[10.5px] sm:text-xs text-white font-cinzel mt-1.5 tracking-normal sm:tracking-wider apple-text-shadow">
              {unit.label}
            </span>
            <span className="text-[10px] gold-accent font-tamil hidden sm:block mt-0.5">
              {unit.tamil}
            </span>
          </div>
        ))}
      </div>

      {countdown.isPast && (
        <p className="text-xs sm:text-sm font-cinzel gold-accent tracking-wide mb-3">
          Auspicious Celebration <span aria-hidden="true">·</span>{' '}
          <span className="font-tamil">மங்கல வாழ்த்துக்கள்</span>
        </p>
      )}

    </div>
  );
};
