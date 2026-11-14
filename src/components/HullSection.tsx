import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { etaleMedia } from '../assets/etaleMedia';

gsap.registerPlugin(ScrollTrigger);

interface HullSectionProps {
  zIndex: number;
}

const SLICE_COUNT = 72;

export function HullSection({ zIndex }: HullSectionProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const topSlicesRef = useRef<(HTMLDivElement | null)[]>([]);
  const waterSlicesRef = useRef<(HTMLDivElement | null)[]>([]);
  const scrollOffsetRef = useRef({ gap: 4, wave: 12 });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      scrollOffsetRef.current = { gap: 0, wave: 0 };
    }

    const ctx = gsap.context(() => {
      if (!prefersReduced) {
        ScrollTrigger.create({
          trigger: track,
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => {
            const open = Math.max(0, 1 - self.progress * 1.18);
            const eased = Math.pow(open, 1.45);
            scrollOffsetRef.current.gap = 4 * eased;
            scrollOffsetRef.current.wave = 12 * eased;
          },
        });
      }
    }, track);

    let rafId = 0;
    let inView = false;
    const start = performance.now();

    const breathe = (now: number) => {
      if (!inView) return;
      const t = (now - start) * 0.001;
      const { gap, wave } = scrollOffsetRef.current;
      const centerIdx = (SLICE_COUNT - 1) * 0.5;

      for (let i = 0; i < SLICE_COUNT; i++) {
        const dx = (i - centerIdx) * gap;
        const dyScroll = Math.sin(i * 0.34 + t * 0.5) * wave;

        const topEl = topSlicesRef.current[i];
        if (topEl) {
          topEl.style.transform = `translate3d(${dx.toFixed(2)}px, ${dyScroll.toFixed(2)}px, 0)`;
        }

        const waterEl = waterSlicesRef.current[i];
        if (waterEl) {
          const breatheY = prefersReduced
            ? 0
            : Math.sin(t * 1.35 + i * 0.24) * 2.6 +
              Math.cos(t * 0.85 - i * 0.16) * 1.35;
          waterEl.style.transform = `translate3d(${dx.toFixed(2)}px, ${(
            dyScroll + breatheY
          ).toFixed(2)}px, 0)`;
        }
      }

      rafId = requestAnimationFrame(breathe);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const nextInView = Boolean(entries[0]?.isIntersecting);
        if (nextInView && !inView) {
          inView = true;
          rafId = requestAnimationFrame(breathe);
        } else if (!nextInView && inView) {
          inView = false;
          cancelAnimationFrame(rafId);
        }
      },
      { rootMargin: '120px 0px 120px 0px', threshold: 0.01 }
    );

    observer.observe(track);

    return () => {
      inView = false;
      cancelAnimationFrame(rafId);
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  const sliceWidthPct = 100 / SLICE_COUNT;

  return (
    <section
      ref={trackRef}
      id="architecture"
      data-sheet="2"
      data-tone="ink"
      className="sheet-track hull bg-[var(--g-hull)] text-[var(--ink)]"
      style={{ zIndex }}
    >
      <div className="track">
        <div className="stick flex flex-col justify-between px-6 pt-[calc(var(--nav)+1.75rem)] pb-8 md:px-12 md:pb-10">
          {/* Top Header Row */}
          <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="cap font-mono-spec text-[11px] font-medium text-[#0284c7]">
                02 · System Architecture
              </p>
              <h2 className="mt-1.5 font-serif-display text-[clamp(1.85rem,3.3vw,3rem)] font-semibold leading-[1.08] tracking-tight">
                Technology chosen for the problem.
              </h2>
            </div>
            <div className="text-left md:text-right font-mono-spec text-[11px] text-[var(--ink-muted)]">
              <div className="cap">ARCHITECTURE FIRST</div>
              <div className="mt-0.5">PRACTICAL · SCALABLE · MAINTAINABLE</div>
            </div>
          </div>

          {/* 72 Vertical Slices split at 61% WL */}
          <div className="mx-auto my-4 flex w-full max-w-[1320px] flex-col items-center justify-center">
            <div
              className="hull-stage shadow-2xl"
              aria-label="ConqDev studio display and compute rack sliced into 72 vertical reflection bands"
            >
              {/* Upper Horizon Row (0% -> 61%) */}
              <div className="hull-row top-row">
                {Array.from({ length: SLICE_COUNT }).map((_, i) => {
                  const leftPct = i * sliceWidthPct;
                  const bgPosX = (i / (SLICE_COUNT - 1)) * 100;
                  return (
                    <div
                      key={`top-${i}`}
                      ref={(el) => {
                        topSlicesRef.current[i] = el;
                      }}
                      className="hull-slice"
                      style={{
                        left: `${leftPct}%`,
                        width: `calc(${sliceWidthPct}% + 1px)`,
                        backgroundImage: `url(${etaleMedia.hull})`,
                        backgroundSize: `${SLICE_COUNT * 100}% ${100 / 0.61}%`,
                        backgroundPosition: `${bgPosX}% 0%`,
                      }}
                    />
                  );
                })}
              </div>

              {/* Subtle Horizon Hairline Indicator */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 z-10 h-px bg-[var(--ink)]/20"
                style={{ top: '61%' }}
              />

              {/* Lower Reflection Row (61% -> 100%) with SVG #ripple + rAF breathe */}
              <div className="hull-row water-row">
                {Array.from({ length: SLICE_COUNT }).map((_, i) => {
                  const leftPct = i * sliceWidthPct;
                  const bgPosX = (i / (SLICE_COUNT - 1)) * 100;
                  return (
                    <div
                      key={`water-${i}`}
                      ref={(el) => {
                        waterSlicesRef.current[i] = el;
                      }}
                      className="hull-slice"
                      style={{
                        left: `${leftPct}%`,
                        width: `calc(${sliceWidthPct}% + 1px)`,
                        backgroundImage: `url(${etaleMedia.hull})`,
                        backgroundSize: `${SLICE_COUNT * 100}% ${100 / 0.39}%`,
                        backgroundPosition: `${bgPosX}% 100%`,
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Architecture Layers Ledger */}
          <div className="mx-auto grid w-full max-w-[1320px] grid-cols-2 gap-5 border-t border-[var(--ink)]/20 pt-4 md:grid-cols-4">
            <div>
              <div className="cap font-mono-spec text-[10px] text-[var(--ink-muted)]">
                Application Layer
              </div>
              <div className="mt-1 font-mono-spec text-sm md:text-base font-medium">
                WEB &amp; CUSTOM SOFTWARE
              </div>
            </div>
            <div>
              <div className="cap font-mono-spec text-[10px] text-[var(--ink-muted)]">
                Backend &amp; Data
              </div>
              <div className="mt-1 font-mono-spec text-sm md:text-base font-medium">
                APIS · AUTH · DATABASES
              </div>
            </div>
            <div>
              <div className="cap font-mono-spec text-[10px] text-[var(--ink-muted)]">
                Cloud &amp; Delivery
              </div>
              <div className="mt-1 font-mono-spec text-sm md:text-base font-medium">
                CONTAINERS · CI/CD · DEVOPS
              </div>
            </div>
            <div>
              <div className="cap font-mono-spec text-[10px] text-[var(--ink-muted)]">
                Intelligence
              </div>
              <div className="mt-1 font-mono-spec text-sm md:text-base font-medium">
                AI WORKFLOWS &amp; AUTOMATION
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
