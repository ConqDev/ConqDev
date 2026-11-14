import { useEffect } from 'react';
import { X, Check } from 'lucide-react';
import type { CaseStudy } from '../data/conqdevData';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onStartSimilar: () => void;
}

export function CaseStudyModal({
  study,
  onClose,
  onStartSimilar,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
    >
      <div
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-blue-700">
                {study.disciplineLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span>{study.clientContext}</span>
            </div>
            <h3
              id="case-study-modal-title"
              className="mt-1.5 text-xl font-bold text-slate-900"
            >
              {study.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study details"
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="max-h-[75vh] overflow-y-auto p-6 space-y-6">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
            <img
              src={study.image}
              alt={study.imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          <p className="text-sm leading-[1.65] text-slate-600">{study.summary}</p>

          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-5">
            <div className="text-xs font-semibold text-slate-900 mb-3">
              Engineering Architecture &amp; Delivery Notes
            </div>
            <ul className="space-y-2.5">
              {study.architecture.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <Check
                    size={15}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-blue-700"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4">
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-slate-500">
                Tooling &amp; Stack
              </div>
              <div className="font-mono-tabular text-xs text-slate-700">
                {study.stack.join(' · ')}
              </div>
            </div>

            <div className="text-right">
              <div className="text-[11px] font-medium text-slate-500">
                Verified Outcome
              </div>
              <div className="font-mono-tabular text-sm font-semibold text-slate-900">
                {study.outcome}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-slate-200 bg-[#F8FAFC] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartSimilar();
            }}
            className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors cursor-pointer"
          >
            Discuss Similar Architecture
          </button>
        </div>
      </div>
    </div>
  );
}
