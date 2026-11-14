import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { GITHUB_LINKS } from '../data/conqdevData';

interface ConqNavbarProps {
  onNavigate: (id: string) => void;
}

const NAV_ITEMS = [
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'selected-work', label: 'Selected Work' },
  { id: 'studio', label: 'Studio' },
  { id: 'contribute', label: 'Contribute' },
];

export function ConqNavbar({ onNavigate }: ConqNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-[#F8FAFC]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNav('top');
          }}
          className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
        >
          ConqDev
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer relative after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:h-px after:w-full after:bg-slate-900 after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
            >
              {item.label}
            </button>
          ))}
          <a
            href={GITHUB_LINKS.org}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 relative after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:h-px after:w-full after:bg-slate-900 after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-150"
          >
            GitHub
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Book Discovery Call
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden p-2 text-slate-700 hover:text-slate-900 cursor-pointer"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-6 py-4">
          <div className="flex flex-col gap-3 text-sm font-medium text-slate-700">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="text-left py-1.5 hover:text-slate-900 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <a
              href={GITHUB_LINKS.org}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1.5 hover:text-slate-900"
            >
              GitHub Organization
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
