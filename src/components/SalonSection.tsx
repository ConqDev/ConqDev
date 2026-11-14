import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { etaleMedia } from '../assets/etaleMedia';

gsap.registerPlugin(ScrollTrigger);

interface SalonSectionProps {
  zIndex: number;
  onSelectService: (serviceTitle: string) => void;
}

const SERVICES = [
  {
    num: '01',
    title: 'Software Development',
    description:
      'Custom software applications designed around real-world requirements.',
    drop: '26px',
    delayK: 0.0,
  },
  {
    num: '02',
    title: 'Web Development',
    description: 'Modern websites, web applications, and digital platforms.',
    drop: '48px',
    delayK: 0.08,
  },
  {
    num: '03',
    title: 'Backend Engineering',
    description:
      'Robust APIs, database architecture, authentication, and system integrations.',
    drop: '32px',
    delayK: 0.16,
  },
  {
    num: '04',
    title: 'Cloud & DevOps',
    description:
      'Application deployment, containerization, infrastructure, and automation.',
    drop: '0px',
    delayK: 0.22,
  },
  {
    num: '05',
    title: 'AI Solutions',
    description:
      'Intelligent applications, AI integration, and workflow automation.',
    drop: '0px',
    delayK: 0.28,
  },
  {
    num: '06',
    title: 'System Architecture',
    description:
      'Scalable application architecture, system design, and technical integration.',
    drop: '0px',
    delayK: 0.34,
  },
];

export function SalonSection({ zIndex, onSelectService }: SalonSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      section.style.setProperty('--k', '1');
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section,
        { '--k': 0 },
        {
          '--k': 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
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
      id="capabilities"
      data-sheet="5"
      data-tone="light"
      className="sheet-track salon bg-[var(--g-salon)] text-[var(--light)]"
      style={{ zIndex, '--k': 0 } as CSSProperties}
    >
      <div className="track">
        <div className="stick relative flex flex-col justify-between">
          {/* Cool Nordic Architectural Software Studio Backdrop */}
          <div className="absolute inset-0">
            <img
              src={etaleMedia.glass}
              alt="ConqDev minimalist Nordic concrete and steel software engineering studio overlooking misty twilight water"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#060a10]/88 via-[#070c14]/52 to-[#060a10]/92"
            />
          </div>

          {/* Eave Header + 3x2 Hanging Frosted Glass Grid + Closing Signature */}
          <div className="relative z-10 mx-auto flex h-full w-full max-w-[1320px] flex-col justify-between px-6 pt-[calc(var(--nav)+2svh)] pb-6 md:px-12 md:pb-8">
            {/* Top Eave Header Band */}
            <div>
              <div className="flex flex-col gap-3 border-b border-white/25 pb-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="cap font-mono-spec text-[11px] font-medium text-[#7dd3fc]">
                    05 · Services &amp; Capabilities
                  </p>
                  <h2 className="mt-1 font-serif-display font-semibold text-[clamp(1.9rem,3.1vw,2.85rem)] leading-[1.06] tracking-tight text-white">
                    What We Do
                  </h2>
                </div>
                <p className="max-w-xl font-sans-body text-[13.5px] md:text-[14.5px] leading-[1.58] text-slate-200 text-balance">
                  We design, develop, and engineer digital solutions that help
                  businesses turn ideas into reliable, scalable, and intelligent
                  software products.
                </p>
              </div>

              {/* Six Numbered Frosted Glass Service Plates (Top row suspended via .cord) */}
              <div className="grid grid-cols-1 gap-4 pt-4 md:pt-0 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-4">
                {SERVICES.map((service, idx) => {
                  const isSuspendedTopRow = idx < 3;
                  return (
                    <div
                      key={service.num}
                      className={isSuspendedTopRow ? 'cord' : 'lg:pt-1'}
                      style={
                        {
                          '--cord-drop': service.drop,
                          '--delay-k': service.delayK,
                        } as CSSProperties
                      }
                    >
                      <button
                        type="button"
                        onClick={() => onSelectService(service.title)}
                        className="salon-glass-card group flex h-full w-full flex-col justify-between p-5 text-left text-[var(--light)] transition-colors hover:border-white/35 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#7dd3fc]"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-mono-spec text-xs font-medium tracking-[0.14em] text-[#7dd3fc] tabular-nums">
                              {service.num}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono-spec text-[10px] tracking-[0.14em] text-slate-300 opacity-70 transition-opacity group-hover:opacity-100 uppercase">
                              <span>Scope</span>
                              <ArrowUpRight size={12} aria-hidden="true" />
                            </span>
                          </div>
                          <h3 className="mt-2 font-serif-display font-semibold text-lg md:text-xl leading-snug text-white">
                            {service.title}
                          </h3>
                          <p className="mt-1.5 font-sans-body text-[13px] md:text-[13.5px] leading-[1.58] text-slate-200">
                            {service.description}
                          </p>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Closing Brand Signature */}
            <div className="mt-6 flex flex-col gap-2 border-t border-white/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-serif-display text-base md:text-lg font-medium tracking-tight text-white">
                ConqDev — Engineering ideas into reality.
              </p>
              <span className="cap font-mono-spec text-[10px] text-slate-300">
                SELECT ANY DISCIPLINE TO START A BRIEF
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
