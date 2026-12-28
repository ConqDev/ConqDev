import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { etaleMedia } from '../assets/etaleMedia';
import { CanvasMotionPlate } from './CanvasMotionPlate';
import type { CaseStudyPlate } from './CaseStudyDrawer';

gsap.registerPlugin(ScrollTrigger);

interface NumbersSectionProps {
  zIndex: number;
  onSelectProject: (project: CaseStudyPlate) => void;
  onScrollToY?: (y: number) => void;
}

const PLATES: CaseStudyPlate[] = [
  {
    id: '14',
    figure: '01',
    unit: 'AI GROWTH & ACQUISITION',
    title: 'Customer Acquisition & Pipeline Systems.',
    caption:
      'Verified client case studies will be published as they are approved. This track outlines how ConqDev structures B2B lead generation, acquisition journeys, and automated sales pipelines.',
    specs: 'B2B LEAD GEN · PIPELINE AUTOMATION · CRM INTEGRATION · AI WORKFLOWS',
    still: etaleMedia.projCanvas,
    client: 'Growth Capability',
    year: 'Solution Scope',
    role: 'AI Growth & Acquisition Architecture',
    architecture:
      'Challenge: Businesses relying on manual outreach and disconnected follow-ups miss qualified opportunities. Approach: Connect structured prospect discovery, conversion-focused landing experiences, CRM pipelines, and automated qualification workflows.',
    outcome:
      'Portfolio Note: Project screenshots, client details, and verified outcomes will be added here as approved engagements become available. No fabricated metrics or client names are shown.',
    stack: ['CRM Integration', 'Sales Automation', 'AI Workflows', 'APIs', 'Analytics'],
  },
  {
    id: '0',
    figure: '02',
    unit: 'DIGITAL PRODUCTS',
    title: 'Web, Mobile Apps & SaaS Platforms.',
    caption:
      'Custom Android and iOS apps, responsive conversion-focused websites, web applications, and scalable SaaS platforms built around real customer workflows.',
    specs: 'MOBILE APPS · WEBSITES · WEB APPS · SAAS · UI/UX DESIGN',
    still: etaleMedia.projRuntime,
    client: 'Product Capability',
    year: 'Solution Scope',
    role: 'Full-Stack Digital Product Development',
    architecture:
      'Challenge: Off-the-shelf software rarely matches unique customer journeys or recurring-revenue business models. Approach: Design clear UI/UX flows backed by React, TypeScript, Node.js, Firebase, and cloud-ready deployment.',
    outcome:
      'Portfolio Note: Verified product case studies and live links will be published once approved for public display.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Firebase'],
  },
  {
    id: '60',
    figure: '03',
    unit: 'ENTERPRISE SOFTWARE',
    title: 'ERP, CRM & Workflow Automation.',
    caption:
      'Centralized business management platforms, custom CRM systems, API integrations, and automated operational workflows designed to remove manual bottlenecks.',
    specs: 'ERP SYSTEMS · CUSTOM CRM · INTEGRATIONS · WORKFLOW AUTOMATION',
    still: etaleMedia.projSystem,
    client: 'Enterprise Capability',
    year: 'Solution Scope',
    role: 'Enterprise Systems & Integration Engineering',
    architecture:
      'Challenge: Operational records trapped across spreadsheets and isolated tools slow decision-making and introduce errors. Approach: Engineer tailored ERP/CRM modules connected cleanly via REST APIs and automated background processes.',
    outcome:
      'Portfolio Note: Client stories and project metrics are published only when verified and approved.',
    stack: ['Firebase Firestore', 'REST APIs', 'Google Cloud', 'Vercel', 'Automation'],
  },
];

function IO(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  const cubic = c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
  return 0.7 * c + 0.3 * cubic;
}

export function NumbersSection({
  zIndex,
  onSelectProject,
  onScrollToY,
}: NumbersSectionProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const innerMediaRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lastPlateIdxRef = useRef<number>(0);
  const [activePlateIndex, setActivePlateIndex] = useState<number>(0);
  const [sectionInView, setSectionInView] = useState<boolean>(false);

  useEffect(() => {
    const track = trackRef.current;
    const rail = railRef.current;
    if (!track || !rail) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = () => window.innerWidth >= 768;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: track,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onEnter: () => setSectionInView(true),
        onLeave: () => setSectionInView(false),
        onEnterBack: () => setSectionInView(true),
        onLeaveBack: () => setSectionInView(false),
        onUpdate: (self) => {
          if (!isDesktop()) {
            rail.style.transform = 'none';
            return;
          }

          const p = prefersReduced ? self.progress : IO(self.progress);
          const maxShift = rail.scrollWidth - window.innerWidth;
          const panX = -p * Math.max(0, maxShift);

          rail.style.transform = `translate3d(${panX.toFixed(2)}px, 0, 0)`;

          const viewportCenter = window.innerWidth * 0.5;
          let nearestIdx = 0;
          let nearestDist = Infinity;

          innerMediaRefs.current.forEach((mediaEl, idx) => {
            if (!mediaEl) return;
            const plateOffset = self.progress * (PLATES.length - 1) - idx;
            const counterX = Math.max(-1, Math.min(1, plateOffset)) * 44;
            mediaEl.style.transform = `translate3d(${counterX.toFixed(2)}px, 0, 0) scale(1.07)`;

            const rect = mediaEl.getBoundingClientRect();
            const dist = Math.abs(rect.left + rect.width * 0.5 - viewportCenter);
            if (dist < nearestDist) {
              nearestDist = dist;
              nearestIdx = idx;
            }
          });

          if (nearestIdx !== lastPlateIdxRef.current) {
            lastPlateIdxRef.current = nearestIdx;
            setActivePlateIndex(nearestIdx);
          }
        },
      });
    }, track);

    return () => ctx.revert();
  }, []);

  const jumpToPlate = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = Math.max(0, track.offsetHeight - window.innerHeight);
    const targetY = docTop + (scrollable * idx) / (PLATES.length - 1);
    if (onScrollToY) {
      onScrollToY(targetY);
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={trackRef}
      id="work"
      data-sheet="3"
      data-tone="light"
      className="sheet-track numbers bg-[var(--g-numbers)] text-[var(--light)]"
      style={{ zIndex }}
    >
      <div className="track">
        <div className="stick flex flex-col justify-center py-20 md:py-0">
          <div className="mx-auto flex w-full max-w-[1320px] flex-wrap items-center justify-between gap-4 px-6 md:absolute md:top-[calc(var(--nav)+2.5svh)] md:left-0 md:right-0 md:px-12 z-20">
            <span className="cap font-mono-spec text-[11px] font-medium text-[#7dd3fc]">
              03 · Our Work &amp; Solution Blueprints
            </span>

            <div className="hidden md:flex items-center gap-2">
              {PLATES.map((plate, i) => (
                <button
                  key={plate.id}
                  type="button"
                  onClick={() => jumpToPlate(i)}
                  className={`cap font-mono-spec text-[10px] px-3 py-1.5 border transition-colors cursor-pointer ${
                    activePlateIndex === i
                      ? 'border-white bg-white text-[#0c1218]'
                      : 'border-white/20 text-white/70 hover:border-white/50 hover:text-white'
                  }`}
                >
                  0{i + 1} · {plate.client}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={railRef}
            className="numbers-rail flex-col md:flex-row md:w-max px-6 md:pl-[6vw] md:pr-[10vw] gap-16 md:gap-[8vw] mt-8 md:mt-0"
          >
            {PLATES.map((plate, index) => {
              const isPlatePlaying = sectionInView && activePlateIndex === index;

              return (
                <article
                  key={plate.id}
                  className="grid w-full md:w-[86vw] max-w-[1160px] shrink-0 grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12 md:pt-12"
                >
                  <div className="lg:col-span-7 relative aspect-[4/3] w-full overflow-hidden bg-[#080d12] border border-white/10">
                    <div
                      ref={(el) => {
                        innerMediaRefs.current[index] = el;
                      }}
                      className="relative h-full w-full will-change-transform"
                      style={{ transform: 'scale(1.08)' }}
                    >
                      <img
                        src={plate.still}
                        alt={plate.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                      <CanvasMotionPlate
                        mode="numeral"
                        variant={plate.id}
                        stillSrc={plate.still}
                        active={isPlatePlaying}
                        className="absolute inset-0 h-full w-full"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-4 md:space-y-5">
                    <div className="flex items-baseline gap-4">
                      <span className="font-serif-display font-semibold text-[clamp(3.75rem,7.5vw,7rem)] leading-none tracking-tight text-[var(--light)]">
                        {plate.figure}
                      </span>
                      <span className="cap font-mono-spec text-[11px] font-medium text-[#7dd3fc]">
                        {plate.unit}
                      </span>
                    </div>

                    <h3 className="font-serif-display font-semibold text-[clamp(1.6rem,2.5vw,2.35rem)] leading-[1.15] text-white text-balance">
                      {plate.title}
                    </h3>

                    <p className="font-sans-body text-[15px] leading-[1.68] text-slate-300 max-w-md">
                      {plate.caption}
                    </p>

                    <div className="border-t border-white/15 pt-3.5 font-mono-spec text-[11px] tracking-[0.14em] text-white/65">
                      {plate.specs}
                    </div>

                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => onSelectProject(plate)}
                        className="cap font-mono-spec text-[11px] px-5 py-2.5 border border-white/35 text-white hover:border-white hover:bg-white hover:text-[#0b1118] transition-colors cursor-pointer"
                      >
                        Inspect Scope
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
