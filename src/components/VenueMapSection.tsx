import React, { useState } from 'react';
import { Navigation, ExternalLink, Copy, Check, MapPin } from 'lucide-react';

interface VenueMapSectionProps {
  className?: string;
}

export const VenueMapSection: React.FC<VenueMapSectionProps> = ({ className = '' }) => {
  const [copied, setCopied] = useState(false);

  const venueName = 'Vysya Mahal';
  const tamilVenueName = 'வைஸ்யா மஹால்';
  const address = 'M56Q+6H5, Military Rd, Ammapet, Salem, Tamil Nadu 636003';
  const destinationUrl =
    'https://www.google.com/maps/dir/?api=1&destination=Vysya+Mahal,+Military+Rd,+Ammapet,+Salem,+Tamil+Nadu+636003';

  const handleCopyAddress = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(`${venueName}, ${address}`).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="venue-location"
      className={`scroll-mt-20 sm:scroll-mt-24 w-full ${className}`}
      aria-label="Wedding Venue and Location Directions"
    >
      <div className="max-w-4xl mx-auto space-y-5">
        {/* Clean Editorial Header */}
        <div className="text-center space-y-1.5 px-2">
          <p className="text-xs font-cinzel font-semibold tracking-wider gold-accent">
            Wedding &amp; Reception Venue
          </p>

          <h2 className="text-[clamp(1.45rem,4.5vw,2.15rem)] font-cinzel font-bold tracking-tight text-balance">
            <span className="maroon-highlight-strong">{venueName}</span>
            <span className="mx-2 text-[#F6D365] font-light apple-text-shadow" aria-hidden="true">·</span>
            <span className="font-tamil gold-accent font-semibold text-lg sm:text-xl">
              {tamilVenueName}
            </span>
          </h2>

          <p className="text-xs sm:text-sm text-white/95 font-outfit apple-text-shadow">
            Ammapet, Salem, Tamil Nadu
          </p>
        </div>

        {/* 100% Transparent Apple Glass Map Card */}
        <div className="rounded-[28px] overflow-hidden apple-glass-card">
          {/* Interactive Map Canvas Link — crystal clear so the temple video is seen right through */}
          <a
            href={destinationUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Vysya Mahal Ammapet Salem in Google Maps"
            className="group relative block w-full h-[210px] sm:h-[260px] md:h-[290px] overflow-hidden select-none bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F6D365]/80"
          >
            {/* Minimalist Cartographic Hairline Overlay */}
            <svg
              className="absolute inset-0 w-full h-full opacity-40 pointer-events-none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <pattern id="venueGrid" width="56" height="56" patternUnits="userSpaceOnUse">
                  <path
                    d="M 56 0 L 0 0 0 56"
                    fill="none"
                    stroke="rgba(246, 211, 101, 0.28)"
                    strokeWidth="0.5"
                  />
                </pattern>
              </defs>

              <rect width="100%" height="100%" fill="url(#venueGrid)" />

              <path
                d="M -20,130 C 200,110 400,160 1000,120"
                fill="none"
                stroke="rgba(255, 255, 255, 0.72)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M 120,-20 Q 320,140 480,210 T 950,320"
                fill="none"
                stroke="rgba(246, 211, 101, 0.55)"
                strokeWidth="1.8"
              />
              <path
                d="M 360,-20 L 520,320"
                fill="none"
                stroke="rgba(255, 255, 255, 0.35)"
                strokeWidth="1.4"
              />

              <text x="8%" y="78%" fill="rgba(255, 255, 255, 0.78)" fontSize="10" fontFamily="sans-serif">
                Salem Town
              </text>
              <text x="74%" y="78%" fill="rgba(255, 255, 255, 0.78)" fontSize="10" fontFamily="sans-serif">
                Ammapet
              </text>
              <text x="8%" y="92%" fill="rgba(246, 211, 101, 0.85)" fontSize="10" fontFamily="sans-serif">
                Military Road
              </text>
            </svg>

            {/* Top Bar inside Map */}
            <div className="absolute top-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/92 border border-[#F6D365]/80 text-[#7A0E1E] font-cinzel font-bold text-xs shadow-sm whitespace-nowrap">
                <span>Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#B45309] shrink-0" aria-hidden="true" />
              </span>

              <span className="px-2.5 py-1 rounded-full apple-glass-sub gold-accent text-[11px] font-mono font-semibold tabular-nums whitespace-nowrap">
                M56Q+6H5
              </span>
            </div>

            {/* Center Venue Pin */}
            <div className="absolute top-[54%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center gap-3 w-max max-w-[calc(100%-2rem)]">
              <div className="relative shrink-0 drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)] group-hover:-translate-y-1 transition-transform">
                <svg width="32" height="40" viewBox="0 0 24 30" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path
                    d="M12 0C5.372 0 0 5.372 0 12C0 19.5 12 30 12 30C12 30 24 19.5 24 12C24 5.372 18.628 0 12 0Z"
                    fill="#7A0E1E"
                  />
                  <circle cx="12" cy="11" r="5" fill="#F6D365" />
                  <circle cx="12" cy="11" r="2.5" fill="#FFFFFF" />
                </svg>
              </div>

              <div className="text-left apple-glass-sub px-3 sm:px-4 py-2 sm:py-2.5 rounded-2xl min-w-0">
                <div className="text-xs sm:text-sm font-cinzel font-bold maroon-highlight leading-snug whitespace-nowrap">
                  {venueName}
                </div>
                <div className="text-[11px] font-tamil gold-accent font-semibold leading-snug mt-0.5 whitespace-nowrap">
                  {tamilVenueName}
                </div>
                <div className="text-[10px] text-white/95 font-sans mt-0.5 whitespace-nowrap apple-text-shadow">
                  Military Rd, Ammapet
                </div>
              </div>
            </div>
          </a>

          {/* Transparent Bottom Bar: Structured Address & Balanced Glass Actions */}
          <div className="p-4 sm:p-5 border-t border-[#F6D365]/25 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="text-left apple-text-shadow min-w-0">
              <div className="text-xs sm:text-sm font-outfit text-white flex items-start gap-2 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#F6D365] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="break-words">{address}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 min-[390px]:grid-cols-2 sm:flex sm:items-center gap-2.5 w-full sm:w-auto shrink-0">
              <button
                type="button"
                onClick={handleCopyAddress}
                aria-live="polite"
                className="w-full sm:w-auto min-w-0 max-w-full min-h-[44px] px-3 sm:px-4 py-2 rounded-full apple-glass-btn text-white text-[11px] sm:text-xs font-cinzel font-semibold apple-text-shadow flex items-center justify-center gap-1.5 cursor-pointer text-center leading-snug focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D365]/80"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F6D365] shrink-0" aria-hidden="true" />
                    <span className="gold-accent font-bold">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F6D365] shrink-0" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>

              <a
                href={destinationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-w-0 max-w-full min-h-[44px] px-3 sm:px-5 py-2 rounded-full bg-white/92 hover:bg-white border border-[#F6D365]/85 text-[#7A0E1E] font-cinzel font-bold text-[11px] sm:text-xs flex items-center justify-center gap-1.5 transition-colors text-center leading-snug shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D365]"
              >
                <Navigation className="w-3.5 h-3.5 text-[#B45309] fill-current shrink-0" aria-hidden="true" />
                <span>Get Directions</span>
                <ExternalLink className="hidden sm:block w-3.5 h-3.5 text-[#B45309] shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
