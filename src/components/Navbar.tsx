import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenGanesha: () => void;
}

const NAV_LINKS = [
  { href: '#engagement', label: 'Engagement', mobileLabel: 'Engagement · நிச்சயதார்த்தம்' },
  { href: '#reception', label: 'Reception', mobileLabel: 'Reception · வரவேற்பு' },
  { href: '#holy-muhurtham', label: 'Muhurtham', mobileLabel: 'Holy Muhurtham · முகூர்த்தம்' },
  { href: '#venue-location', label: 'Venue', mobileLabel: 'Venue & Map · இடம்' }
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenGanesha }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full apple-glass-bar border-b pt-[env(safe-area-inset-top)]">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 lg:gap-8 px-4 sm:px-6 h-14">
        {/* Zone 1: Single-line brand wordmark in Royal Maroon highlight */}
        <a
          href="#top"
          className="text-[11px] min-[360px]:text-[13px] sm:text-[15px] lg:text-[17px] font-cinzel font-bold tracking-tight maroon-highlight whitespace-nowrap truncate min-w-0 hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D365]/70 rounded-md"
        >
          Jayapradeep &amp; Sankarii
        </a>

        {/* Zone 2: Clean single-line navigation links in Crisp White with Gold hover */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-3 lg:gap-8 text-xs font-cinzel tracking-wider text-white/95 apple-text-shadow"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F6D365] hover:underline underline-offset-4 decoration-[#F6D365]/75 transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D365]/70 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Apple glass primary action on desktop, compact 44px touch menu on mobile */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenGanesha}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 min-h-[36px] rounded-full bg-white/90 hover:bg-white border border-[#F6D365]/75 text-[#7A0E1E] text-xs font-cinzel font-bold tracking-wider whitespace-nowrap shrink-0 cursor-pointer shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D365]"
          >
            Welcome Card
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mr-2 rounded-full text-white hover:text-[#F6D365] hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D365]/70"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Ultra-Transparent Apple Frosted Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden bg-black/35 backdrop-blur-2xl border-b border-[#F6D365]/30 px-4 py-3 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[44px] px-3.5 rounded-2xl text-xs font-cinzel text-white apple-text-shadow hover:bg-white/15 hover:text-[#F6D365] transition-colors"
            >
              {link.mobileLabel}
            </a>
          ))}

          <div className="pt-2 mt-1 border-t border-[#F6D365]/25">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenGanesha();
              }}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-full bg-white/92 hover:bg-white border border-[#F6D365]/80 text-[#7A0E1E] text-xs font-cinzel font-bold tracking-wider cursor-pointer shadow-sm"
            >
              View Welcome Card
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
