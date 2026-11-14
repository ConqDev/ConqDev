import { ArrowUpRight, GitBranch, MessageSquare, Code2 } from 'lucide-react';
import { GITHUB_LINKS } from '../data/conqdevData';

interface StudioFoundersSectionProps {
  onStartProject: () => void;
}

export function StudioFoundersSection({ onStartProject }: StudioFoundersSectionProps) {
  return (
    <section id="studio" className="border-b border-slate-200 bg-[#F8FAFC] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 space-y-16">
        {/* Two-Founder Studio Overview */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="text-xs font-semibold tracking-wide text-blue-700">
              The Studio
            </div>
            <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-tight text-slate-900 text-balance">
              Two engineers. Direct execution, zero handoffs.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-base leading-[1.7] text-slate-600">
              ConqDev was founded by two software engineers who saw teams lose
              weeks to flaky test suites, fragile deployment pipelines, and
              unmaintained internal tooling. We operate deliberately small: the
              engineers you speak with in discovery are the same engineers who
              write your validation suites, configure your telemetry, and ship
              alongside your team.
            </p>

            <div className="grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Operational Discipline
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Every pipeline and observability dashboard is built for the
                  engineers maintaining it twelve months after handoff—documented,
                  typed, and minimal.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Open-Source Foundations
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  We publish reusable workflow patterns, validation harnesses,
                  and engineering notes openly through our GitHub organization.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Open Source & Contribute Block (mirrors GitHub README links cleanly) */}
        <div
          id="contribute"
          className="rounded-xl border border-slate-200 bg-white p-7 lg:p-10"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <div className="text-xs font-semibold tracking-wide text-blue-700">
                Open Source &amp; Community
              </div>
              <h3 className="mt-1.5 text-xl font-bold text-slate-900">
                Explore ConqDev on GitHub
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Inspect our repositories, join architectural discussions, or
                collaborate with us on delivery tooling and quality automation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={GITHUB_LINKS.org}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <Code2 size={14} aria-hidden="true" />
                <span>Organization</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>

              <a
                href={GITHUB_LINKS.repositories}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <GitBranch size={14} aria-hidden="true" />
                <span>Repositories</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>

              <a
                href={GITHUB_LINKS.discussions}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <MessageSquare size={14} aria-hidden="true" />
                <span>Discussions</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onStartProject}
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Contribute / Partner
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
