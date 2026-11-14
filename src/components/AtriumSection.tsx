import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { etaleMedia } from '../assets/etaleMedia';

gsap.registerPlugin(ScrollTrigger);

interface AtriumSectionProps {
  zIndex: number;
}

const CADENCE_STEPS = [
  {
    step: '01 · Discovery & Planning',
    title: 'Requirements & System Architecture',
    detail:
      'We start by understanding business requirements and objectives, then plan clean data models, API boundaries, and technical architecture before writing production code.',
  },
  {
    step: '02 · Build & Verification',
    title: 'Development & Quality Assurance',
    detail:
      'We implement modular, maintainable software iteratively alongside thorough testing, code review, and security validation to catch issues early.',
  },
  {
    step: '03 · Release & Continuity',
    title: 'Deployment, Documentation & Handover',
    detail:
      'We handle cloud deployment and release automation, accompanied by clear technical documentation and straightforward handover for long-term maintainability.',
  },
];

const DELIVERY_STANDARDS = [
  'REQUIREMENTS & OBJECTIVES',
  'SYSTEM ARCHITECTURE',
  'TESTING & QUALITY ASSURANCE',
  'DOCUMENTATION & HANDOVER',
];

export function AtriumSection({ zIndex }: AtriumSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      section.style.setProperty('--sx', '56%');
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section,
        { '--sx': '46%' },
        {
          '--sx': '68%',
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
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
      id="studio"
      data-sheet="4"
      data-tone="ink"
      className="sheet atrium relative flex min-h-[100svh] flex-col justify-between bg-gradient-to-b from-[#f4f7fb] via-[#eef3f8] to-[#e9eff6] text-[var(--ink)]"
      style={{ zIndex }}
    >
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-between px-6 pt-[calc(var(--nav)+3.5svh)] pb-8 md:px-12">
        {/* Top Architectural Header */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="cap font-mono-spec text-[11px] font-medium text-[#0284c7]">
              04 · Engineering Process
            </p>
            <h2 className="mt-2 font-serif-display text-[clamp(2rem,3.5vw,3.15rem)] font-semibold leading-[1.08] tracking-tight text-balance">
              Structured from requirements to handover.
            </h2>
          </div>
          <p className="cap font-mono-spec text-[11px] text-[var(--ink-muted)]">
            TWO ENGINEERS · DIRECT COLLABORATION
          </p>
        </div>

        {/* Center 12-Column Asymmetric Split: Sculptural Hardware Gallery + Unboxed Hairline Ledger */}
        <div className="my-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Columns: Framed Nordic Compute Plinth with GSAP --sx Sunlight Sweep */}
          <div className="lg:col-span-7">
            <figure className="relative overflow-hidden border border-[#0b121c]/12 bg-[#dce3ec] shadow-[0_24px_60px_rgba(11,18,28,0.12)]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={etaleMedia.relief}
                  alt="ConqDev precision anodized compute blade modules arranged on a Nordic basalt gallery plinth"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              {/* Animated daylight sweep overlay (--sx: 46% -> 68%) */}
              <div className="sweep" aria-hidden="true" />
            </figure>
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono-spec text-[10px] tracking-[0.16em] text-[var(--ink-muted)] uppercase">
              <span>Fig. 04 · End-to-End Engineering Workflow</span>
              <span>Plan · Build · Verify · Deliver</span>
            </div>
          </div>

          {/* Right 5 Columns: Unboxed Architectural Delivery Cadence Ledger */}
          <div className="lg:col-span-5 flex flex-col">
            {CADENCE_STEPS.map((item) => (
              <div
                key={item.step}
                className="border-t border-[#0b121c]/15 py-5 first:pt-4 last:border-b last:pb-5"
              >
                <div className="cap font-mono-spec text-[10px] font-medium text-[#0284c7]">
                  {item.step}
                </div>
                <h3 className="mt-1.5 font-serif-display text-xl md:text-2xl font-semibold leading-snug text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 font-sans-body text-[14px] leading-[1.65] text-[var(--ink-muted)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Hairline Engineering Standards Row */}
        <div className="grid grid-cols-2 gap-4 border-t border-[#0b121c]/15 pt-4 font-mono-spec text-[10px] tracking-[0.16em] text-[var(--ink-muted)] md:grid-cols-4">
          {DELIVERY_STANDARDS.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
