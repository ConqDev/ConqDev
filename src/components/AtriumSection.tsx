import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { etaleMedia } from '../assets/etaleMedia';

gsap.registerPlugin(ScrollTrigger);

interface AtriumSectionProps {
  zIndex: number;
}

const PROCESS_STEPS = [
  {
    step: 'Step 01 · Discover',
    detail: 'Understand business objectives, challenges, and requirements.',
  },
  {
    step: 'Step 02 · Strategize',
    detail: 'Define the solution, scope, technology, and execution plan.',
  },
  {
    step: 'Step 03 · Design',
    detail: 'Create user-friendly interfaces and system architecture.',
  },
  {
    step: 'Step 04 · Develop',
    detail: 'Build, integrate, and implement the solution.',
  },
  {
    step: 'Step 05 · Test & Launch',
    detail: 'Validate functionality, performance, security, and deployment.',
  },
  {
    step: 'Step 06 · Support & Improve',
    detail: 'Provide ongoing improvements and technical assistance as agreed.',
  },
];

const WHY_CHOOSE_STANDARDS = [
  'BUSINESS-FIRST APPROACH',
  'TAILORED SOLUTIONS',
  'AI & AUTOMATION READY',
  'TRANSPARENT COMMUNICATION',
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
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="cap font-mono-spec text-[11px] font-medium text-[#0284c7]">
              04 · Our Process
            </p>
            <h2 className="mt-2 font-serif-display text-[clamp(2rem,3.5vw,3.15rem)] font-semibold leading-[1.08] tracking-tight text-balance">
              Six clear steps from discovery to launch.
            </h2>
          </div>
          <p className="cap font-mono-spec text-[11px] text-[var(--ink-muted)]">
            FLEXIBLE · PROJECT-BASED SCOPING
          </p>
        </div>

        <div className="my-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left 6 Columns: Framed Compute Plinth with GSAP --sx Sunlight Sweep */}
          <div className="lg:col-span-6">
            <figure className="relative overflow-hidden border border-[#0b121c]/12 bg-[#dce3ec] shadow-[0_24px_60px_rgba(11,18,28,0.12)]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={etaleMedia.relief}
                  alt="ConqDev architectural compute modules arranged on a gallery plinth"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="sweep" aria-hidden="true" />
            </figure>
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono-spec text-[10px] tracking-[0.16em] text-[var(--ink-muted)] uppercase">
              <span>Fig. 04 · Delivery Process</span>
              <span>Discover · Build · Launch · Support</span>
            </div>
          </div>

          {/* Right 6 Columns: 6-Step Unboxed Hairline Process Ledger */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="border-t border-[#0b121c]/15 py-4"
              >
                <div className="cap font-mono-spec text-[10px] font-medium text-[#0284c7]">
                  {item.step}
                </div>
                <p className="mt-1.5 font-sans-body text-[13.5px] leading-[1.6] text-[var(--ink-muted)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 border-t border-[#0b121c]/15 pt-4 font-mono-spec text-[10px] tracking-[0.16em] text-[var(--ink-muted)] md:grid-cols-4">
          {WHY_CHOOSE_STANDARDS.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
