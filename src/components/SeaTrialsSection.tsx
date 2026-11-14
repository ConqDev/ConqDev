import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { etaleMedia } from '../assets/etaleMedia';

gsap.registerPlugin(ScrollTrigger);

interface SeaTrialsSectionProps {
  zIndex: number;
  onOpenInquiry: () => void;
  onNavigateTop: () => void;
}

const ENGAGEMENT_MODELS = [
  {
    name: 'Software & Web Apps',
    duration: 'CUSTOM BUILD',
    note: 'Custom software development, modern websites, and full-featured web applications.',
  },
  {
    name: 'Backend & Databases',
    duration: 'SYSTEM CORE',
    note: 'Backend and API development, database design, authentication, and third-party integrations.',
  },
  {
    name: 'Cloud, AI & Maintenance',
    duration: 'SCALE & CARE',
    note: 'Cloud deployment and DevOps, AI integration and automation, and ongoing software optimization.',
  },
];

export function SeaTrialsSection({
  zIndex,
  onOpenInquiry,
  onNavigateTop,
}: SeaTrialsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLImageElement | null>(null);
  const rocksRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const rocks = rocksRef.current;
    if (!section || !bg || !rocks) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bg,
        { yPercent: -5, scale: 1.08 },
        {
          yPercent: 4,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        rocks,
        { yPercent: 6, scale: 1.06 },
        {
          yPercent: -2,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      data-sheet="6"
      data-tone="light"
      className="sheet sea-trials relative flex min-h-[100svh] flex-col justify-between bg-[var(--g-trials)] text-[var(--light)]"
      style={{ zIndex }}
    >
      {/* Background Layer (frame-bg) */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={bgRef}
          src={etaleMedia.frameBg}
          alt="ConqDev software engineering workstation backdrop"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center will-change-transform opacity-40"
        />
      </div>

      {/* Foreground Layered Hardware Detail (frame-rocks) with feathered center opening */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          ref={rocksRef}
          src={etaleMedia.frameRocks}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="rocks-mask h-full w-full object-cover object-center will-change-transform opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#05080d]/96 via-[#070c14]/78 to-[#05080d]/92"
        />
      </div>

      {/* Centered Call to Action, Engagement Options & Quiet Footer */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-between px-6 pt-[calc(var(--nav)+5svh)] pb-8 md:px-12">
        <div className="mx-auto my-auto w-full max-w-4xl text-center">
          <p className="cap font-mono-spec text-[11px] font-medium text-[#7dd3fc]">
            06 · Services &amp; Contact
          </p>
          <h2 className="mt-3 font-serif-display text-[clamp(2.2rem,4.4vw,3.9rem)] font-semibold leading-[1.08] tracking-tight text-balance">
            Let&rsquo;s build practical, dependable software.
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-sans-body text-[15px] leading-[1.7] text-white/85">
            Whether you are a startup launching a new product or a business
            modernizing internal systems, we welcome conversations about your
            requirements, architecture, and software ideas.
          </p>

          {/* Compact 3-tier architectural engagement ledger */}
          <div className="mt-8 grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            {ENGAGEMENT_MODELS.map((m) => (
              <div
                key={m.name}
                className="border border-white/15 bg-white/[0.04] p-5 backdrop-blur-md transition-colors hover:bg-white/[0.08]"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-serif-display font-semibold text-lg text-white">
                    {m.name}
                  </span>
                  <span className="font-mono-spec text-[10px] tracking-[0.14em] text-[#7dd3fc] uppercase tabular-nums">
                    {m.duration}
                  </span>
                </div>
                <p className="mt-2 font-sans-body text-xs leading-relaxed text-slate-300">
                  {m.note}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="cap font-mono-spec text-[11px] px-7 py-3.5 bg-[#f4f7fa] text-[#0b1118] hover:bg-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              Start a Conversation
            </button>
            <button
              type="button"
              onClick={onNavigateTop}
              className="cap font-mono-spec text-[11px] px-6 py-3.5 border border-white/35 bg-[#091017]/50 text-white hover:border-white transition-colors cursor-pointer"
            >
              Back to Top
            </button>
          </div>
        </div>

        {/* Quiet Footer */}
        <footer className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-5 font-mono-spec text-[10px] tracking-[0.18em] text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <span>CONQDEV · INDEPENDENT SOFTWARE ENGINEERING DUO</span>
          <span>ENGINEERING IDEAS INTO REALITY · © 2026 CONQDEV</span>
        </footer>
      </div>
    </section>
  );
}
