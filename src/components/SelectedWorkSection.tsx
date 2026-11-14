import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy, type DisciplineId } from '../data/conqdevData';

interface SelectedWorkSectionProps {
  activeFilter: DisciplineId | 'all';
  onFilterChange: (filter: DisciplineId | 'all') => void;
  onInspectStudy: (study: CaseStudy) => void;
}

const FILTER_TABS: { id: DisciplineId | 'all'; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'quality', label: 'Quality Engineering' },
  { id: 'reliability', label: 'Platform Reliability' },
  { id: 'dx', label: 'Developer Experience' },
  { id: 'delivery', label: 'Delivery Systems' },
];

export function SelectedWorkSection({
  activeFilter,
  onFilterChange,
  onInspectStudy,
}: SelectedWorkSectionProps) {
  const visibleStudies =
    activeFilter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.discipline === activeFilter);

  return (
    <section id="selected-work" className="border-b border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Header + Interactive Filter Bar */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <div className="text-xs font-semibold tracking-wide text-blue-700">
              Selected Engineering Work
            </div>
            <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-tight text-slate-900 text-balance">
              Systems built for release confidence.
            </h2>
          </div>

          {/* Functional Segmented Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter case studies by engineering discipline"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onFilterChange(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Showcase Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleStudies.map((study, index) => {
            const isLead = activeFilter === 'all' && index === 0;
            return (
              <article
                key={study.id}
                className={`group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] transition-colors hover:border-slate-300 ${
                  isLead ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
                }`}
              >
                {/* Visual Surface */}
                <div
                  className={`overflow-hidden bg-slate-100 ${
                    isLead
                      ? 'md:col-span-6 h-60 md:h-full'
                      : 'aspect-[4/3] w-full border-b border-slate-200'
                  }`}
                >
                  <img
                    src={study.image}
                    alt={study.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                {/* Content Surface */}
                <div
                  className={`flex flex-col justify-between p-6 lg:p-8 ${
                    isLead ? 'md:col-span-6' : 'flex-1'
                  }`}
                >
                  <div>
                    {/* Zero-Pill Unboxed Metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-medium text-slate-700">
                        {study.disciplineLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{study.clientContext}</span>
                    </div>

                    <h3 className="mt-3 text-xl font-semibold leading-snug text-slate-900">
                      {study.title}
                    </h3>

                    <p className="mt-3 text-sm leading-[1.65] text-slate-600">
                      {study.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4">
                    <div>
                      <div className="text-[11px] font-medium text-slate-500">
                        Measured Outcome
                      </div>
                      <div className="font-mono-tabular text-sm font-semibold text-slate-900">
                        {study.outcome}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onInspectStudy(study)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-900 bg-white border border-slate-300 hover:border-slate-400 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Inspect Architecture</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
