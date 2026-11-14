import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { etaleMedia } from '../assets/etaleMedia';

gsap.registerPlugin(ScrollTrigger);

interface ReflectionSectionProps {
  zIndex: number;
}

const BAND_COUNT = 72;

function off(index: number, spread: number): number {
  const wave =
    Math.sin(index * 0.26 + 0.4) * 32 + Math.cos(index * 0.14 - 0.8) * 18;
  return wave * spread;
}

export function ReflectionSection({ zIndex }: ReflectionSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bandsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bands = bandsRef.current.filter(Boolean) as HTMLElement[];

    if (prefersReduced) {
      bands.forEach((b) => gsap.set(b, { x: 0 }));
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          const distFromCenter = Math.abs(p - 0.5) * 2;
          const spread = Math.pow(Math.max(0, distFromCenter - 0.08) / 0.92, 1.15);

          for (let i = 0; i < bands.length; i++) {
            const x = off(i, spread) * (p < 0.5 ? 1 : -0.65);
            bands[i].style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
          }
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="reflection"
      data-sheet="1"
      data-tone="ink"
      className="reflect text-[var(--ink)]"
      style={{ zIndex }}
    >
      <div className="strip px-6 py-8 md:px-12">
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left editorial column */}
          <div className="lg:col-span-4 space-y-4">
            <p className="cap font-mono-spec text-[11px] font-medium text-[#0284c7]">
              01 · Engineering Philosophy
            </p>
            <h2 className="font-serif-display text-[clamp(1.95rem,3.2vw,2.9rem)] font-semibold leading-[1.1] tracking-tight text-balance">
              Practical software built to last.
            </h2>
            <p className="font-sans-body text-[15px] leading-[1.68] text-[var(--ink-muted)] max-w-sm">
              We focus on clean and maintainable code, practical problem-solving,
              and thoughtful software architecture—building dependable products
              designed for long-term clarity rather than unnecessary complexity.
            </p>
          </div>

          {/* Central 72-band sliced strip art */}
          <div className="lg:col-span-4 flex justify-center">
            <div
              className="strip-bands"
              aria-label="Anodized compute monolith reflection fractured into 72 horizontal bands"
            >
              {Array.from({ length: BAND_COUNT }).map((_, i) => {
                const topPct = (i / BAND_COUNT) * 100;
                const heightPct = 100 / BAND_COUNT;
                const bgPosY = (i / (BAND_COUNT - 1)) * 100;

                return (
                  <b
                    key={i}
                    ref={(el) => {
                      bandsRef.current[i] = el;
                    }}
                    style={{
                      top: `${topPct}%`,
                      height: `calc(${heightPct}% + 0.75px)`,
                      backgroundImage: `url(${etaleMedia.stripArt})`,
                      backgroundSize: `100% ${BAND_COUNT * 100}%`,
                      backgroundPosition: `50% ${bgPosY}%`,
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* Right engineering principles */}
          <div className="lg:col-span-4 lg:pl-6 space-y-5">
            <div className="border-t border-slate-300 pt-4">
              <div className="cap font-mono-spec text-[10px] text-[var(--ink-muted)]">
                Code Quality
              </div>
              <div className="mt-1.5 font-serif-display text-2xl font-semibold">
                Clean &amp; maintainable code
              </div>
              <p className="mt-1 font-sans-body text-xs text-[var(--ink-muted)]">
                Readable modules, clear boundaries, and long-term maintainability.
              </p>
            </div>
            <div className="border-t border-slate-300 pt-4">
              <div className="cap font-mono-spec text-[10px] text-[var(--ink-muted)]">
                Engineering Standards
              </div>
              <div className="mt-1.5 font-serif-display text-2xl font-semibold">
                Reliability &amp; security
              </div>
              <p className="mt-1 font-sans-body text-xs text-[var(--ink-muted)]">
                Thoughtful validation, secure authentication, and dependable APIs.
              </p>
            </div>
            <div className="border-t border-slate-300 pt-4">
              <div className="cap font-mono-spec text-[10px] text-[var(--ink-muted)]">
                Growth Readiness
              </div>
              <div className="mt-1.5 font-serif-display text-2xl font-semibold">
                Scalability &amp; performance
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
