import { ArrowRight, Check } from 'lucide-react';
import { CAPABILITIES, type DisciplineId } from '../data/conqdevData';

interface CapabilitiesSectionProps {
  onSelectDiscipline: (discipline: DisciplineId) => void;
}

export function CapabilitiesSection({ onSelectDiscipline }: CapabilitiesSectionProps) {
  return (
    <section id="capabilities" className="border-b border-slate-200 bg-[#F8FAFC] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="text-xs font-semibold tracking-wide text-blue-700">
            What We Engineer
          </div>
          <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-tight text-slate-900 text-balance">
            Practical, operational, and credibility-driven foundations.
          </h2>
          <p className="mt-3 text-base leading-[1.65] text-slate-600">
            We work at the intersection of software quality, delivery systems,
            and developer experience—automating what matters and removing
            friction on the path from idea to production.
          </p>
        </div>

        {/* 2x2 Architectural Capability Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CAPABILITIES.map((pillar) => (
            <article
              key={pillar.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 transition-colors hover:border-slate-300"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-4">
                  <h3 className="text-lg font-semibold text-slate-900">
                    {pillar.index}. {pillar.title}
                  </h3>
                  <span className="font-mono-tabular text-xs text-slate-500 whitespace-nowrap shrink-0">
                    {pillar.outcomeMetric}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-[1.65] text-slate-600">
                  {pillar.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {pillar.practices.map((practice) => (
                    <li
                      key={practice}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <Check
                        size={15}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-blue-700"
                      />
                      <span>{practice}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => onSelectDiscipline(pillar.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 transition-colors cursor-pointer"
                >
                  <span>View {pillar.title} Work</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
