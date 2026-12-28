import { useEffect, useRef, useState } from 'react';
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

type CategoryKey = 'growth' | 'product' | 'enterprise';

const SERVICE_CATEGORIES: Record<
  CategoryKey,
  {
    label: string;
    subtitle: string;
    items: { num: string; title: string; description: string; benefit: string }[];
  }
> = {
  growth: {
    label: 'AI Growth & Acquisition',
    subtitle: 'Predictable pipelines, outreach systems, and intelligent automation.',
    items: [
      {
        num: '01',
        title: 'B2B Lead Generation',
        description: 'Identify and reach relevant business prospects.',
        benefit: 'Higher-intent commercial conversations.',
      },
      {
        num: '02',
        title: 'Customer Acquisition',
        description: 'Build structured acquisition strategies and conversion journeys.',
        benefit: 'Repeatable paths from interest to inquiry.',
      },
      {
        num: '03',
        title: 'Sales Pipeline Automation',
        description: 'Streamline lead qualification, follow-ups, and pipeline management.',
        benefit: 'Fewer dropped leads and faster responses.',
      },
      {
        num: '04',
        title: 'CRM Integration',
        description: 'Connect customer information and sales workflows.',
        benefit: 'Unified account context without manual entry.',
      },
      {
        num: '05',
        title: 'AI-Powered Business Automation',
        description: 'Reduce repetitive tasks through intelligent workflows.',
        benefit: 'More time for high-value operations.',
      },
    ],
  },
  product: {
    label: 'Digital Products',
    subtitle: 'Custom mobile apps, websites, web apps, SaaS, and UI/UX design.',
    items: [
      {
        num: '01',
        title: 'Mobile App Development',
        description: 'Custom Android and iOS application development.',
        benefit: 'Fast, reliable mobile experiences.',
      },
      {
        num: '02',
        title: 'Website Development',
        description: 'Professional, responsive, conversion-focused websites.',
        benefit: 'Clear positioning that drives inquiries.',
      },
      {
        num: '03',
        title: 'Web Application Development',
        description: 'Custom applications designed around business workflows.',
        benefit: 'Software matched to how your team works.',
      },
      {
        num: '04',
        title: 'SaaS Development',
        description: 'Scalable subscription-based software products.',
        benefit: 'Maintainable recurring-revenue platforms.',
      },
      {
        num: '05',
        title: 'UI/UX Design',
        description: 'Intuitive and user-friendly digital experiences.',
        benefit: 'Stronger adoption and conversion clarity.',
      },
    ],
  },
  enterprise: {
    label: 'Enterprise Software',
    subtitle: 'ERP, CRM, custom software, integrations, and operational automation.',
    items: [
      {
        num: '01',
        title: 'ERP Development',
        description: 'Centralized business management systems.',
        benefit: 'Clear cross-department operational visibility.',
      },
      {
        num: '02',
        title: 'CRM Development',
        description: 'Customer relationship and sales management platforms.',
        benefit: 'Better follow-through and retention.',
      },
      {
        num: '03',
        title: 'Custom Business Software',
        description: 'Software designed around specific operational requirements.',
        benefit: 'Removes awkward tool workarounds.',
      },
      {
        num: '04',
        title: 'System Integration',
        description: 'Connect existing business tools and platforms.',
        benefit: 'Eliminates data silos and duplicate entry.',
      },
      {
        num: '05',
        title: 'Workflow Automation',
        description: 'Improve productivity and reduce manual processes.',
        benefit: 'Faster, less error-prone daily execution.',
      },
    ],
  },
};

const CATEGORY_ORDER: CategoryKey[] = ['growth', 'product', 'enterprise'];

export function SalonSection({ zIndex, onSelectService }: SalonSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('growth');
  const current = SERVICE_CATEGORIES[activeCategory];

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
          <div className="absolute inset-0">
            <img
              src={etaleMedia.glass}
              alt="ConqDev architectural studio backdrop"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#060a10]/90 via-[#070c14]/60 to-[#060a10]/94"
            />
          </div>

          <div className="relative z-10 mx-auto flex h-full w-full max-w-[1320px] flex-col justify-between px-6 pt-[calc(var(--nav)+2svh)] pb-6 md:px-12 md:pb-8">
            <div>
              <div className="flex flex-col gap-4 border-b border-white/25 pb-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="cap font-mono-spec text-[11px] font-medium text-[#7dd3fc]">
                    05 · Services
                  </p>
                  <h2 className="mt-1 font-serif-display font-semibold text-[clamp(1.85rem,3vw,2.7rem)] leading-[1.06] tracking-tight text-white">
                    {current.label}
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
                  {CATEGORY_ORDER.map((key) => {
                    const isSelected = activeCategory === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveCategory(key)}
                        className={`cap font-mono-spec text-[10px] px-3 py-2 border transition-colors cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'border-white bg-white text-[#0b1118]'
                            : 'border-white/25 text-white/75 hover:border-white/60 hover:text-white'
                        }`}
                      >
                        {SERVICE_CATEGORIES[key].label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 pt-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-4">
                {current.items.map((service, idx) => {
                  const isSuspendedTopRow = idx < 3;
                  const drop = idx === 0 ? '20px' : idx === 1 ? '38px' : idx === 2 ? '26px' : '0px';
                  const delayK = idx * 0.06;
                  return (
                    <div
                      key={`${activeCategory}-${service.num}`}
                      className={isSuspendedTopRow ? 'cord' : 'lg:pt-1'}
                      style={
                        {
                          '--cord-drop': drop,
                          '--delay-k': delayK,
                        } as CSSProperties
                      }
                    >
                      <button
                        type="button"
                        onClick={() => onSelectService(service.title)}
                        className="salon-glass-card group flex h-full w-full flex-col justify-between p-4 md:p-5 text-left text-[var(--light)] transition-colors hover:border-white/35 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#7dd3fc]"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-mono-spec text-xs font-medium tracking-[0.14em] text-[#7dd3fc] tabular-nums">
                              {service.num}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono-spec text-[10px] tracking-[0.14em] text-slate-300 opacity-75 transition-opacity group-hover:opacity-100 uppercase">
                              <span>Discuss</span>
                              <ArrowUpRight size={12} aria-hidden="true" />
                            </span>
                          </div>
                          <h3 className="mt-2 font-serif-display font-semibold text-base md:text-lg leading-snug text-white">
                            {service.title}
                          </h3>
                          <p className="mt-1.5 font-sans-body text-[12.5px] md:text-[13px] leading-[1.55] text-slate-200">
                            {service.description}
                          </p>
                          <p className="mt-2 border-t border-white/10 pt-2 font-sans-body text-[11.5px] text-[#cbd5e1]">
                            {service.benefit}
                          </p>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2 border-t border-white/15 pt-3.5 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-serif-display text-sm md:text-base font-medium tracking-tight text-white">
                {current.subtitle}
              </p>
              <span className="cap font-mono-spec text-[10px] text-slate-300">
                SELECT ANY SERVICE TO START A PROJECT BRIEF
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
