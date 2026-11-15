import { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, Mail, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { GITHUB_LINKS } from '../data/conqdevData';

export type FooterDocTopic = 'docs' | 'privacy' | 'terms';

interface SiteFooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenInquiry: () => void;
  onModalOpenChange?: (isOpen: boolean) => void;
}

const QUICK_LINKS = [
  { label: 'Home', sectionId: 'hero' },
  { label: 'Craft', sectionId: 'reflection' },
  { label: 'Architecture', sectionId: 'architecture' },
  { label: 'Process', sectionId: 'studio' },
  { label: 'What We Do', sectionId: 'capabilities' },
  { label: 'Contact', sectionId: 'contact' },
];

const PROJECT_LINKS = [
  { label: 'All Technical Builds', sectionId: 'work' },
  { label: 'Operations & Workflow Platform', sectionId: 'work' },
  { label: 'Containerized API & Delivery', sectionId: 'work' },
  { label: 'Intelligent Intake Assistant', sectionId: 'work' },
];

const INFO_CONTENT: Record<
  FooterDocTopic,
  { kicker: string; title: string; paragraphs: string[] }
> = {
  docs: {
    kicker: 'CONQDEV · DOCUMENTATION',
    title: 'Engineering Documentation & Handover',
    paragraphs: [
      'Every project delivered by ConqDev includes clear technical documentation structured for long-term maintainability by internal teams and future contributors.',
      'Standard deliverables cover repository setup and environment configuration, system architecture overviews, relational database schemas, API endpoint references, and repeatable deployment runbooks.',
      'Public repositories, architectural notes, and community discussions are maintained under our GitHub organization.',
    ],
  },
  privacy: {
    kicker: 'CONQDEV · PRIVACY POLICY',
    title: 'Privacy & Data Handling',
    paragraphs: [
      'This portfolio website is a showcase of ConqDev engineering capabilities and technical work. We do not run behavioral advertising trackers or sell visitor data.',
      'Information entered into the project inquiry brief (such as your name, email address, and project requirements) is used solely to review and respond to your software engineering inquiry.',
      'If you have questions regarding project confidentiality or data handling prior to starting a conversation, please note them in your brief.',
    ],
  },
  terms: {
    kicker: 'CONQDEV · TERMS OF USE',
    title: 'Terms of Use',
    paragraphs: [
      'All content, brand marks, visual assets, and project descriptions presented on this website belong to ConqDev and are provided for informational purposes.',
      'Project engagements, deliverables, source code ownership, and support scopes are governed by mutually agreed project statements prior to development.',
      'External links to GitHub, LinkedIn, and Instagram are provided for reference and are subject to those platforms’ respective terms and policies.',
    ],
  },
};

function GitHubIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function SiteFooter({
  onNavigate,
  onOpenInquiry,
  onModalOpenChange,
}: SiteFooterProps) {
  const [activeTopic, setActiveTopic] = useState<FooterDocTopic | null>(null);

  useEffect(() => {
    onModalOpenChange?.(activeTopic !== null);
  }, [activeTopic, onModalOpenChange]);

  useEffect(() => {
    if (!activeTopic) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveTopic(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTopic]);

  const activeInfo = activeTopic ? INFO_CONTENT[activeTopic] : null;

  return (
    <>
      <footer
        aria-label="Site footer"
        className="relative z-[15] border-t border-white/12 bg-[#05080d] text-[var(--light)]"
      >
        <div className="mx-auto max-w-[1320px] px-6 py-14 md:px-12 md:py-16">
          {/* Primary Footer Grid */}
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
            {/* Brand Identity & Social Links */}
            <div className="md:col-span-5 space-y-4">
              <button
                type="button"
                onClick={() => onNavigate('hero')}
                className="inline-flex items-center gap-2.5 font-serif-display font-semibold text-xl leading-none tracking-tight text-white hover:opacity-85 transition-opacity cursor-pointer focus-visible:outline-1 focus-visible:outline-white"
                aria-label="ConqDev — Back to top"
              >
                <BrandMark tone="light" decorative className="h-6" />
                <span className="leading-none">ConqDev</span>
              </button>

              <p className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-[#7dd3fc]">
                Engineering ideas into reality.
              </p>

              <p className="max-w-sm font-sans-body text-sm leading-[1.68] text-slate-300">
                An independent software engineering duo designing and building
                custom software, modern web platforms, backend systems, cloud
                infrastructure, and AI solutions.
              </p>

              {/* Social Media & Direct Contact Icons */}
              <div className="pt-2 flex items-center gap-3">
                <a
                  href={GITHUB_LINKS.org}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ConqDev on GitHub"
                  title="GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-white/[0.03] text-white/75 hover:border-white/45 hover:bg-white/[0.08] hover:text-white transition-colors focus-visible:outline-1 focus-visible:outline-white"
                >
                  <GitHubIcon />
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ConqDev on LinkedIn"
                  title="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-white/[0.03] text-white/75 hover:border-white/45 hover:bg-white/[0.08] hover:text-white transition-colors focus-visible:outline-1 focus-visible:outline-white"
                >
                  <LinkedInIcon />
                </a>

                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ConqDev on Instagram"
                  title="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-white/[0.03] text-white/75 hover:border-white/45 hover:bg-white/[0.08] hover:text-white transition-colors focus-visible:outline-1 focus-visible:outline-white"
                >
                  <InstagramIcon />
                </a>

                <button
                  type="button"
                  onClick={onOpenInquiry}
                  aria-label="Contact ConqDev via email brief"
                  title="Contact / Project Brief"
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-white/[0.03] text-white/75 hover:border-white/45 hover:bg-white/[0.08] hover:text-white transition-colors cursor-pointer focus-visible:outline-1 focus-visible:outline-white"
                >
                  <Mail size={17} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Quick Navigation */}
            <div className="md:col-span-2 md:col-start-7">
              <h3 className="cap font-mono-spec text-[10px] font-medium text-white/50 mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 font-sans-body text-sm">
                {QUICK_LINKS.map((item) => (
                  <li key={item.sectionId}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.sectionId)}
                      className="text-left text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-1 focus-visible:outline-white"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Projects */}
            <div className="md:col-span-3">
              <h3 className="cap font-mono-spec text-[10px] font-medium text-white/50 mb-4">
                Projects
              </h3>
              <ul className="space-y-2.5 font-sans-body text-sm">
                {PROJECT_LINKS.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.sectionId)}
                      className="text-left text-slate-300 hover:text-white transition-colors cursor-pointer focus-visible:outline-1 focus-visible:outline-white"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* GitHub & Documentation */}
            <div className="md:col-span-2">
              <h3 className="cap font-mono-spec text-[10px] font-medium text-white/50 mb-4">
                Resources
              </h3>
              <ul className="space-y-2.5 font-sans-body text-sm">
                <li>
                  <a
                    href={GITHUB_LINKS.org}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors whitespace-nowrap focus-visible:outline-1 focus-visible:outline-white"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={13} aria-hidden="true" className="opacity-65" />
                  </a>
                </li>
                <li>
                  <a
                    href={GITHUB_LINKS.repositories}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors whitespace-nowrap focus-visible:outline-1 focus-visible:outline-white"
                  >
                    <span>Repositories</span>
                    <ArrowUpRight size={13} aria-hidden="true" className="opacity-65" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveTopic('docs')}
                    className="text-left text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-1 focus-visible:outline-white"
                  >
                    Documentation
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenInquiry}
                    className="text-left text-[#7dd3fc] hover:text-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-1 focus-visible:outline-white"
                  >
                    Start a Project
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright & Legal Row */}
          <div className="mt-12 flex flex-col gap-4 border-t border-white/12 pt-6 font-mono-spec text-[11px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} ConqDev. All rights reserved.</span>

            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => setActiveTopic('privacy')}
                className="hover:text-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-1 focus-visible:outline-white"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActiveTopic('terms')}
                className="hover:text-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-1 focus-visible:outline-white"
              >
                Terms of Use
              </button>
              <button
                type="button"
                onClick={() => onNavigate('hero')}
                className="inline-flex items-center gap-1.5 text-white/75 hover:text-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-1 focus-visible:outline-white"
              >
                <span>Top</span>
                <ArrowUp size={13} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Lightweight Info Drawer for Documentation, Privacy, and Terms */}
      {activeInfo && (
        <div
          className="fixed inset-0 z-[60] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-info-title"
        >
          <div
            className="fixed inset-0 bg-[#05090e]/70 backdrop-blur-sm transition-opacity"
            onClick={() => setActiveTopic(null)}
          />

          <aside className="relative z-10 flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-white/15 bg-[#0a1017]/96 p-7 text-[#f4f7fa] backdrop-blur-xl md:p-10">
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-5">
                <div>
                  <p className="cap font-mono-spec text-[10px] font-medium text-[#7dd3fc]">
                    {activeInfo.kicker}
                  </p>
                  <h2
                    id="footer-info-title"
                    className="mt-1.5 font-serif-display font-semibold text-2xl text-white"
                  >
                    {activeInfo.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTopic(null)}
                  aria-label="Close panel"
                  className="p-2 text-white/70 hover:text-white transition-colors cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mt-7 space-y-4 font-sans-body text-[15px] leading-[1.7] text-slate-300">
                {activeInfo.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              {activeTopic === 'docs' && (
                <div className="mt-7 border-t border-white/15 pt-6 space-y-3">
                  <a
                    href={GITHUB_LINKS.repositories}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cap inline-flex items-center gap-2 font-mono-spec text-[11px] px-5 py-3 bg-[#f4f7fa] text-[#0b1118] hover:bg-white transition-colors"
                  >
                    <span>Browse GitHub Repositories</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>

            <div className="mt-8 border-t border-white/12 pt-5 flex items-center justify-between">
              <span className="font-mono-spec text-[10px] tracking-[0.14em] text-white/50">
                CONQDEV · ENGINEERING IDEAS INTO REALITY
              </span>
              <button
                type="button"
                onClick={() => setActiveTopic(null)}
                className="cap font-mono-spec text-[11px] px-4 py-2 border border-white/25 text-white/85 hover:border-white transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
