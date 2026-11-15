import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  tone: 'ink' | 'light';
  onNavigate: (sectionId: string) => void;
  onOpenInquiry: () => void;
}

const NAV_LINKS = [
  { id: 'reflection', label: 'Craft' },
  { id: 'architecture', label: 'Stack' },
  { id: 'work', label: 'Work' },
  { id: 'studio', label: 'Process' },
  { id: 'capabilities', label: 'What We Do' },
];

export function Navbar({ tone, onNavigate, onOpenInquiry }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`etale-nav ${tone === 'light' ? 'tone-light' : 'tone-ink'}`}
      role="banner"
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('hero')}
          className="inline-flex items-center gap-2.5 font-serif-display font-semibold text-lg leading-none tracking-tight whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-1 focus-visible:outline-current"
          aria-label="ConqDev Home"
        >
          <BrandMark tone={tone} decorative className="h-6 translate-y-[0.5px]" />
          <span className="leading-none">ConqDev</span>
        </button>

        {/* Zone 2: Concise Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="cap font-sans-body text-[11px] font-normal opacity-80 hover:opacity-100 transition-opacity whitespace-nowrap shrink-0 cursor-pointer relative after:content-[''] after:absolute after:left-0 after:bottom-[-3px] after:h-px after:w-full after:bg-current after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-1 focus-visible:outline-current"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={onOpenInquiry}
            className="cap font-mono-spec text-[11px] px-4 py-2 border border-current/35 hover:border-current transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-1 focus-visible:outline-current"
          >
            Enquire
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className={`md:hidden px-6 py-5 border-b backdrop-blur-md ${
            tone === 'light'
              ? 'bg-[#090f16]/90 border-white/15 text-[#f4f7fa]'
              : 'bg-[#e8eef4]/92 border-slate-900/10 text-[#0f1720]'
          }`}
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="cap text-left font-sans-body text-xs py-1.5 opacity-85 hover:opacity-100 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                handleLinkClick('contact');
              }}
              className="cap text-left font-sans-body text-xs py-1.5 opacity-85 hover:opacity-100 cursor-pointer"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
