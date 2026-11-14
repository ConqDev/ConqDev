import { ArrowUpRight } from 'lucide-react';
import { CONQDEV_IMAGES, GITHUB_LINKS, STUDIO_METRICS } from '../data/conqdevData';

interface ConqHeroProps {
  onStartProject: () => void;
  onExploreWork: () => void;
}

export function ConqHero({ onStartProject, onExploreWork }: ConqHeroProps) {
  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-[1200px] px-6 pt-12 pb-12 lg:pt-16 lg:pb-16">
        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Value Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>Independent Engineering Studio</span>
              <span aria-hidden="true">·</span>
              <span>Founded by Two Developers</span>
            </div>

            <h1 className="mt-4 text-[clamp(2.25rem,4.1vw,3.65rem)] font-bold leading-[1.08] tracking-tight text-slate-900 text-balance">
              Quality engineering for resilient software.
            </h1>

            <p className="mt-5 max-w-[60ch] text-base leading-[1.65] text-slate-600">
              ConqDev is an independent software studio focused on building
              confidence into delivery: quality, maintainability, platform
              reliability, and developer velocity. We design systems and tooling
              that help teams move fast without sacrificing trust in their
              releases.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onStartProject}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Start a Project
              </button>

              <button
                type="button"
                onClick={onExploreWork}
                className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 border border-slate-300 hover:border-slate-400 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Review Selected Work
              </button>

              <a
                href={GITHUB_LINKS.org}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
              >
                <span>GitHub Organization</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Matching-Height Studio Visual */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <img
                src={CONQDEV_IMAGES.heroStudio}
                alt="ConqDev engineering workstation showing system pipeline graphs and code architecture"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center lg:h-full"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 md:grid-cols-4">
          {STUDIO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="font-mono-tabular text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {metric.label}
              </div>
              <p className="text-xs leading-relaxed text-slate-500">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
