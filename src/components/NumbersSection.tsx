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
    unit: 'WEB & BACKEND',
    title: 'Modular Operations & Workflow Platform.',
    caption:
      'Built to replace fragmented spreadsheets and manual approvals with a unified web application featuring role-based access, structured relational data, and audit logging.',
    specs: 'WEB APPLICATION · ROLE-BASED AUTH · REST APIS · RELATIONAL DB',
    still: etaleMedia.projCanvas,
    client: 'Operations Platform',
    year: 'ConqDev Build',
    role: 'End-to-End Architecture & Full-Stack Build',
    architecture:
      'Problem: Teams managing multi-step operational records across disconnected tools face data drift and permission gaps. Solution: Designed a modular full-stack web platform backed by a normalized relational database, strict server-side validation, and role-scoped API endpoints.',
    outcome:
      'Key Features: Role-based user authentication, configurable approval workflows, searchable record tables, CSV/structured exports, and automated audit trail logging.',
    stack: ['Web Frontend', 'REST API', 'PostgreSQL', 'Authentication', 'CI/CD'],
  },
  {
    id: '0',
    figure: '02',
    unit: 'CLOUD & DEVOPS',
    title: 'Containerized API & Delivery Pipeline.',
    caption:
      'Designed to eliminate manual server setup and environment drift through containerized backend services, database migrations, and automated deployment pipelines.',
    specs: 'BACKEND APIS · CONTAINERS · CI/CD AUTOMATION · CLOUD DEPLOYMENT',
    still: etaleMedia.projRuntime,
    client: 'Cloud Pipeline',
    year: 'ConqDev Build',
    role: 'Backend Engineering & DevOps Architecture',
    architecture:
      'Problem: Inconsistent hosting environments and manual deployment steps slow down releases and introduce configuration errors. Solution: Engineered a containerized API architecture with reproducible local-to-cloud parity, automated migration checks, and structured logging.',
    outcome:
      'Key Features: Containerized application services, automated build and test workflows, versioned schema migrations, health-check endpoints, and repeatable cloud deployment.',
    stack: ['Backend API', 'Docker', 'Cloud Infrastructure', 'CI/CD', 'Observability'],
  },
  {
    id: '60',
    figure: '03',
    unit: 'AI SOLUTIONS',
    title: 'Intelligent Intake & Workflow Assistant.',
    caption:
      'Created to automate repetitive document parsing and triage by connecting language-model extraction with deterministic validation rules and webhook integrations.',
    specs: 'AI INTEGRATION · STRUCTURED EXTRACTION · WEBHOOKS · AUTOMATION',
    still: etaleMedia.projSystem,
    client: 'AI Workflow',
    year: 'ConqDev Build',
    role: 'AI Integration & System Engineering',
    architecture:
      'Problem: Unstructured requests and manual document entry consume engineering and operations time. Solution: Built an AI-assisted processing pipeline that parses incoming inputs into schema-validated records before routing them to existing backend systems.',
    outcome:
      'Key Features: Structured JSON extraction, schema validation and fallback handling, human-in-the-loop review queue, background task processing, and webhook integrations.',
    stack: ['LLM APIs', 'Background Workers', 'Schema Validation', 'Webhooks', 'Automation'],
  },
];

// Smooth S-curve with steady non-zero slope so scrolling never stalls at edges or shoots past in middle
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
          {/* Chapter Index Header + Quick Case Selector */}
          <div className="mx-auto flex w-full max-w-[1320px] flex-wrap items-center justify-between gap-4 px-6 md:absolute md:top-[calc(var(--nav)+2.5svh)] md:left-0 md:right-0 md:px-12 z-20">
            <span className="cap font-mono-spec text-[11px] font-medium text-[#7dd3fc]">
              03 · Technical Builds &amp; Solutions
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

          {/* Horizontal Panned Plates Rail (stacks cleanly on mobile) */}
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
                  {/* Visual Plate with Counter-Shifted Inner Still + Viewport-Triggered Canvas Motion */}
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

                  {/* Typographic Case Study Plate */}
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
                        Inspect Architecture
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
