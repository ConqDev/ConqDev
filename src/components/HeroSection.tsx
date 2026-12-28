import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import { etaleMedia } from '../assets/etaleMedia';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  zIndex: number;
  onStartProject: () => void;
  onExploreServices: () => void;
}

const SLICE_COUNT = 48;

const HERO_PILLARS = [
  { value: 'Business Growth', label: 'Lead Gen & Sales Pipelines' },
  { value: 'Intelligent Tech', label: 'AI, Web, Mobile & SaaS' },
  { value: 'Automation', label: 'Workflows & CRM Integration' },
  { value: 'Enterprise', label: 'ERP, CRM & Custom Software' },
];

export function HeroSection({
  zIndex,
  onStartProject,
  onExploreServices,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const wordmarkRef = useRef<HTMLHeadingElement | null>(null);
  const stageRevealRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const topImgRef = useRef<HTMLImageElement | null>(null);
  const glassWrapRef = useRef<HTMLDivElement | null>(null);
  const glassSlicesRef = useRef<(HTMLDivElement | null)[]>([]);
  const scrollSpreadRef = useRef({ gap: 0, wave: 0 });

  useEffect(() => {
    const section = sectionRef.current;
    const wordmark = wordmarkRef.current;
    const stageReveal = stageRevealRef.current;
    const stage = stageRef.current;
    const topImg = topImgRef.current;
    const glassWrap = glassWrapRef.current;
    if (!section || !wordmark) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      gsap.set(wordmark, { clipPath: 'inset(0% 0 -0.2em 0)', yPercent: 0 });
      if (stageReveal) gsap.set(stageReveal, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmark,
        {
          clipPath: 'inset(100% 0 -0.2em 0)',
          yPercent: 16,
        },
        {
          clipPath: 'inset(0% 0 -0.2em 0)',
          yPercent: 0,
          duration: 1.15,
          delay: 0.06,
          ease: 'power3.out',
        }
      );

      if (stageReveal) {
        gsap.fromTo(
          stageReveal,
          { opacity: 0.85, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            delay: 0.1,
            ease: 'power3.out',
          }
        );
      }

      if (stage) {
        gsap.fromTo(
          stage,
          { y: 0 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (topImg) {
        gsap.fromTo(
          topImg,
          { yPercent: 0 },
          {
            yPercent: -4,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (glassWrap) {
        gsap.fromTo(
          glassWrap,
          {
            yPercent: 0,
            scale: 1,
            filter: 'blur(0px)',
          },
          {
            yPercent: -3,
            scale: 1.14,
            filter: 'blur(16px)',
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          const p = Math.max(0, Math.min(1, self.progress));
          const eased = Math.pow(p, 1.25);
          scrollSpreadRef.current.gap = 2.6 * eased;
          scrollSpreadRef.current.wave = 7.5 * eased;
        },
      });
    }, section);

    let rafId = 0;
    let inView = true;
    const start = performance.now();

    const shimmerGlass = (now: number) => {
      if (!inView) return;
      const t = (now - start) * 0.001;
      const { gap, wave } = scrollSpreadRef.current;
      const centerIdx = (SLICE_COUNT - 1) * 0.5;

      for (let i = 0; i < SLICE_COUNT; i++) {
        const el = glassSlicesRef.current[i];
        if (!el) continue;

        const dx = (i - centerIdx) * gap;
        const dyScroll = Math.sin(i * 0.36 + t * 0.45) * wave;
        const idleBreath =
          Math.sin(t * 1.15 + i * 0.24) * 1.5 +
          Math.cos(t * 0.72 - i * 0.16) * 0.85;

        el.style.transform = `translate3d(${dx.toFixed(2)}px, ${(
          dyScroll + idleBreath
        ).toFixed(2)}px, 0)`;
      }

      rafId = requestAnimationFrame(shimmerGlass);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const nextInView = Boolean(entries[0]?.isIntersecting);
        if (nextInView && !inView) {
          inView = true;
          rafId = requestAnimationFrame(shimmerGlass);
        } else if (!nextInView && inView) {
          inView = false;
          cancelAnimationFrame(rafId);
        }
      },
      { rootMargin: '80px 0px 80px 0px', threshold: 0.01 }
    );

    observer.observe(section);
    rafId = requestAnimationFrame(shimmerGlass);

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
      ref={sectionRef}
      id="hero"
      data-sheet="0"
      data-tone="ink"
      className="sheet hero relative flex min-h-[100svh] flex-col justify-between bg-gradient-to-b from-[#eef3f8] via-[#f2f6fa] to-[var(--g-strip)] text-[var(--ink)]"
      style={{ zIndex }}
    >
      {/* Upper Elevated Editorial Header Band */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-between px-6 pt-[calc(var(--nav)+2.5svh)] pb-6 md:px-12 md:pb-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-spec text-[11px] font-medium">
              <span className="cap text-[#0284c7]">
                00 · AI Business Growth &amp; Technology Agency
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="cap text-[var(--ink-muted)]">
                Build Smarter. Automate Faster. Grow Bigger.
              </span>
            </div>

            <h1
              ref={wordmarkRef}
              className="hero-wordmark mt-2.5 font-serif-display font-semibold text-[var(--ink)] text-balance max-w-2xl"
              style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)', lineHeight: 1.03 }}
            >
              Turn Business Opportunities Into Predictable Growth.
            </h1>
          </div>

          <div className="max-w-xl lg:pb-1">
            <p className="font-sans-body text-[15px] md:text-[16px] leading-[1.6] text-[var(--ink-muted)] text-balance">
              ConqDev combines AI-powered growth strategies, intelligent
              automation, and custom software development to help businesses
              acquire customers, streamline operations, and scale.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onStartProject}
                className="cap font-mono-spec text-[11px] font-medium px-6 py-3 bg-[#0b121c] text-[#f8fafc] hover:bg-[#0284c7] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0284c7]"
              >
                Start a Project
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="cap inline-flex items-center gap-2 border-b border-[#0b121c]/30 pb-1 font-mono-spec text-[11px] font-medium text-[var(--ink)] hover:border-[#0284c7] hover:text-[#0284c7] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-1 focus-visible:outline-[#0284c7]"
              >
                <span>Explore Our Services</span>
                <ArrowDownRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Center Sculptural Full-Width Showcase with Scroll-Triggered Parallax & Glass Blur */}
        <div ref={stageRevealRef} className="my-5 md:my-6">
          <div
            ref={stageRef}
            className="hero-stage border border-[#0b121c]/12 bg-[#dbe3ec]"
            aria-label="ConqDev Nordic workstation and spatial wireframe enclosure reflected in studio glass"
          >
            <div className="hero-row top-row">
              <img
                ref={topImgRef}
                src={etaleMedia.hero}
                alt="ConqDev minimalist workstation displaying connected system architecture"
                referrerPolicy="no-referrer"
                className="absolute top-0 left-0 w-full h-[calc(100%/0.67)] max-w-none object-cover object-[center_60%] will-change-transform"
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 z-10 h-px bg-white/30"
              style={{ top: '67%' }}
            />

            <div className="hero-row glass-row" aria-hidden="true">
              <div ref={glassWrapRef} className="hero-glass-slices">
                {Array.from({ length: SLICE_COUNT }).map((_, i) => {
                  const leftPct = i * sliceWidthPct;
                  return (
                    <div
                      key={`hero-glass-${i}`}
                      ref={(el) => {
                        glassSlicesRef.current[i] = el;
                      }}
                      className="hero-slice"
                      style={{
                        left: `${leftPct}%`,
                        width: `calc(${sliceWidthPct}% + 1px)`,
                      }}
                    >
                      <img
                        src={etaleMedia.hero}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="pointer-events-none select-none absolute max-w-none object-cover object-[center_60%]"
                        style={{
                          width: `calc((100% - 1px) * ${SLICE_COUNT})`,
                          height: 'calc(100% / 0.33)',
                          top: 'calc(-0.67 / 0.33 * 100%)',
                          left: `calc(${-i} * (100% - 1px))`,
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono-spec text-[10px] tracking-[0.16em] text-[var(--ink-muted)] uppercase">
            <span>Fig. 00 · ConqDev</span>
            <span>AI Growth · Automation · Software Engineering</span>
          </div>
        </div>

        {/* Bottom 4-Column Architectural Proof Ledger */}
        <div className="grid grid-cols-2 gap-5 border-t border-[#0b121c]/15 pt-4 md:grid-cols-4">
          {HERO_PILLARS.map((item) => (
            <div key={item.label}>
              <div className="font-serif-display text-xl md:text-2xl font-semibold tracking-tight text-[var(--ink)]">
                {item.value}
              </div>
              <div className="cap mt-1 font-mono-spec text-[10px] text-[var(--ink-muted)]">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
