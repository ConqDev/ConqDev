import { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';

export interface CaseStudyPlate {
  id: '14' | '0' | '60';
  figure: string;
  unit: string;
  title: string;
  caption: string;
  specs: string;
  still: string;
  client: string;
  year: string;
  role: string;
  architecture: string;
  outcome: string;
  stack: string[];
}

interface CaseStudyDrawerProps {
  project: CaseStudyPlate | null;
  onClose: () => void;
  onEnquireProject: (projectTitle: string) => void;
}

export function CaseStudyDrawer({
  project,
  onClose,
  onEnquireProject,
}: CaseStudyDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-drawer-title"
    >
      <div
        className="fixed inset-0 bg-[#05090e]/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <aside className="relative z-10 flex h-full w-full max-w-xl flex-col justify-between overflow-y-auto border-l border-white/15 bg-[#0c131b]/95 p-7 text-[#f4f7fa] backdrop-blur-xl md:p-10">
        <div>
          <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-5">
            <div>
              <p className="cap font-mono-spec text-[10px] font-medium text-[#7dd3fc]">
                {project.year} · {project.client}
              </p>
              <h2
                id="case-study-drawer-title"
                className="mt-1.5 font-serif-display font-semibold text-2xl md:text-3xl text-white"
              >
                {project.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study drawer"
              className="p-2 text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          {/* Preview Still */}
          <div className="mt-6 aspect-[4/3] w-full overflow-hidden border border-white/15">
            <img
              src={project.still}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Focus Area & Delivery Scope */}
          <div className="mt-6 grid grid-cols-2 gap-4 border-y border-white/15 py-4">
            <div>
              <div className="cap font-mono-spec text-[10px] text-white/55">
                Build Index
              </div>
              <div className="mt-1 font-serif-display font-semibold text-2xl text-white">
                {project.figure}{' '}
                <span className="font-mono-spec text-[10px] tracking-[0.18em] text-[#7dd3fc] uppercase">
                  {project.unit}
                </span>
              </div>
            </div>
            <div>
              <div className="cap font-mono-spec text-[10px] text-white/55">
                Engineering Scope
              </div>
              <div className="mt-1.5 font-sans-body text-sm text-white/90">
                {project.role}
              </div>
            </div>
          </div>

          {/* Technical Breakdown */}
          <div className="mt-6 space-y-5">
            <div>
              <h3 className="cap font-mono-spec text-[10px] text-white/55">
                Problem &amp; Solution
              </h3>
              <p className="mt-2 font-sans-body text-sm leading-[1.7] text-white/85">
                {project.architecture}
              </p>
            </div>

            <div>
              <h3 className="cap font-mono-spec text-[10px] text-white/55">
                Important Features
              </h3>
              <p className="mt-2 font-sans-body text-sm leading-[1.7] text-white/85">
                {project.outcome}
              </p>
            </div>

            <div>
              <h3 className="cap font-mono-spec text-[10px] text-white/55">
                Relevant Technologies
              </h3>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono-spec text-xs text-white/80">
                {project.stack.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    <span>{item}</span>
                    {idx < project.stack.length - 1 && (
                      <span aria-hidden="true" className="text-white/35">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
          <button
            type="button"
            onClick={() => onEnquireProject(project.title)}
            className="cap inline-flex items-center gap-2 font-mono-spec text-[11px] px-5 py-3 bg-[#f4f7fa] text-[#0b1118] hover:bg-white transition-colors cursor-pointer"
          >
            <span>Discuss a Similar Project</span>
            <ArrowUpRight size={14} />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="cap font-mono-spec text-[11px] px-4 py-3 border border-white/25 text-white/85 hover:border-white transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </aside>
    </div>
  );
}
