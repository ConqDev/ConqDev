import { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, Mail, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

export type FooterDocTopic = 'privacy' | 'terms';

interface SiteFooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenInquiry: () => void;
  onModalOpenChange?: (isOpen: boolean) => void;
}

const CONTACT_EMAIL = 'conqdev1@gmail.com';
const INSTAGRAM_URL = (import.meta.env.VITE_INSTAGRAM_URL as string | undefined)?.trim() || '';

const QUICK_LINKS = [
  { label: 'Home', sectionId: 'hero' },
  { label: 'About', sectionId: 'about' },
  { label: 'Stack', sectionId: 'architecture' },
  { label: 'Our Work', sectionId: 'work' },
  { label: 'Process', sectionId: 'studio' },
  { label: 'Services', sectionId: 'capabilities' },
  { label: 'Solutions & FAQ', sectionId: 'contact' },
];

const SERVICE_LINKS = [
  { label: 'AI Growth & Acquisition', sectionId: 'capabilities' },
  { label: 'Digital Product Development', sectionId: 'capabilities' },
  { label: 'Enterprise Software Solutions', sectionId: 'capabilities' },
  { label: 'Industries We Serve', sectionId: 'contact' },
];

const INFO_CONTENT: Record<
  FooterDocTopic,
  { kicker: string; title: string; paragraphs: string[] }
> = {
  privacy: {
    kicker: 'CONQDEV · PRIVACY POLICY',
    title: 'Privacy & Data Handling',
    paragraphs: [
      'When you submit the inquiry form or email conqdev1@gmail.com, you may share your name, business email, company name, service interest, optional budget estimate, and project description.',
      'Project inquiry submissions are processed securely through Formspree (formspree.io) and delivered to ConqDev solely to review and respond to your inquiry.',
      'This website does not run behavioral advertising trackers or sell visitor information. External links are subject to those platforms’ own privacy policies. Consult qualified legal counsel for jurisdiction-specific compliance review.',
    ],
  },
  terms: {
    kicker: 'CONQDEV · TERMS & CONDITIONS',
    title: 'Terms & Conditions',
    paragraphs: [
      'Content, branding, and descriptions presented on this website are provided for informational purposes regarding ConqDev’s AI business growth and software engineering services.',
      'Pricing is flexible and project-based, evaluated per project on requirements, complexity, and scope. Final deliverables, ownership, timelines, and support are governed by a separate written agreement.',
      'Links to external platforms are provided for convenience and remain subject to their respective terms. These terms should be reviewed by qualified legal counsel before formal commercial reliance.',
    ],
  },
};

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
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
            {/* Brand Identity */}
            <div className="md:col-span-5 space-y-4">
              <button
                type="button"
                onClick={() => onNavigate('hero')}
                className="inline-flex items-center gap-2.5 font-serif-display font-semibold text-xl leading-none tracking-tight text-white hover:opacity-85 transition-opacity cursor-pointer"
                aria-label="ConqDev — Back to top"
              >
                <BrandMark tone="light" decorative className="h-6" />
                <span className="leading-none">ConqDev</span>
              </button>

              <p className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-[#7dd3fc]">
                Build Smarter. Automate Faster. Grow Bigger.
              </p>

              <p className="max-w-sm font-sans-body text-sm leading-[1.68] text-slate-300">
                AI-powered business growth and technology agency helping
                businesses acquire customers, automate operations, and build
                custom software.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4 text-sm">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 text-[#7dd3fc] hover:text-white transition-colors"
                >
                  <Mail size={15} aria-hidden="true" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div className="md:col-span-2 md:col-start-7">
              <h3 className="cap font-mono-spec text-[10px] font-medium text-white/50 mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 font-sans-body text-sm">
                {QUICK_LINKS.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.sectionId)}
                      className="text-left text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="md:col-span-3">
              <h3 className="cap font-mono-spec text-[10px] font-medium text-white/50 mb-4">
                Services
              </h3>
              <ul className="space-y-2.5 font-sans-body text-sm">
                {SERVICE_LINKS.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.sectionId)}
                      className="text-left text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div className="md:col-span-2">
              <h3 className="cap font-mono-spec text-[10px] font-medium text-white/50 mb-4">
                Connect
              </h3>
              <ul className="space-y-2.5 font-sans-body text-sm">
                {INSTAGRAM_URL && (
                  <li>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors whitespace-nowrap"
                    >
                      <span>Instagram</span>
                      <ArrowUpRight size={13} aria-hidden="true" className="opacity-65" />
                    </a>
                  </li>
                )}
                <li>
                  <button
                    type="button"
                    onClick={onOpenInquiry}
                    className="text-left text-[#7dd3fc] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Start a Project
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-white/12 pt-6 font-mono-spec text-[11px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} ConqDev. All rights reserved.</span>

            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => setActiveTopic('privacy')}
                className="hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActiveTopic('terms')}
                className="hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                Terms &amp; Conditions
              </button>
              <button
                type="button"
                onClick={() => onNavigate('hero')}
                className="inline-flex items-center gap-1.5 text-white/75 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Top</span>
                <ArrowUp size={13} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </footer>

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
            </div>

            <div className="mt-8 border-t border-white/12 pt-5 flex items-center justify-between">
              <span className="font-mono-spec text-[10px] tracking-[0.14em] text-white/50">
                CONQDEV · {CONTACT_EMAIL}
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
