import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { X, Check } from 'lucide-react';

interface SeaTrialDrawerProps {
  open: boolean;
  initialTopic?: string | null;
  onClose: () => void;
}

const ENGAGEMENTS = [
  'Custom Software Development',
  'Website & Web Application Development',
  'Backend & API Development',
  'Database Design & Integration',
  'Cloud Deployment & DevOps',
  'AI Integration & Automation',
  'Software Maintenance & Optimization',
];

const SERVICE_ALIASES: Record<string, string> = {
  'Software Development': 'Custom Software Development',
  'Web Development': 'Website & Web Application Development',
  'Backend Engineering': 'Backend & API Development',
  'Cloud & DevOps': 'Cloud Deployment & DevOps',
  'AI Solutions': 'AI Integration & Automation',
  'System Architecture': 'Custom Software Development',
};

const WINDOWS = ['Discovery & Planning', 'New Product Build', 'Maintenance & Scaling'];

export function SeaTrialDrawer({
  open,
  initialTopic,
  onClose,
}: SeaTrialDrawerProps) {
  const [scope, setScope] = useState(ENGAGEMENTS[0]);
  const [windowTarget, setWindowTarget] = useState(WINDOWS[0]);
  const [duration, setDuration] = useState('Scoped Project');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);

  useEffect(() => {
    if (!initialTopic) return;
    const mappedScope = SERVICE_ALIASES[initialTopic] ?? initialTopic;
    if (ENGAGEMENTS.includes(mappedScope)) {
      setScope(mappedScope);
      setNotes(`Service interest: ${initialTopic}`);
    } else {
      setNotes(`Reference build: ${initialTopic}`);
    }
  }, [initialTopic]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName) {
      setError('Please enter your name or engineering team.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid work email address.');
      return;
    }

    setError(null);
    const code = `CNQ-DEV-${Math.floor(1000 + Math.random() * 8999)}`;
    setReferenceCode(code);
  };

  const handleReset = () => {
    setReferenceCode(null);
    setName('');
    setEmail('');
    setNotes('');
    setError(null);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="commission-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#05090e]/65 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-white/15 bg-[#0c131b]/95 p-7 text-[#f4f7fa] backdrop-blur-xl md:p-10">
        <div>
          <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-5">
            <div>
              <p className="cap font-mono-spec text-[10px] font-medium text-[#7dd3fc]">
                CONQDEV · PROJECT INQUIRY
              </p>
              <h2
                id="commission-drawer-title"
                className="mt-1.5 font-serif-display font-semibold text-2xl md:text-3xl text-white"
              >
                Discuss Your Project Idea
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close inquiry drawer"
              className="p-2 text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          {referenceCode ? (
            <div className="mt-10 space-y-6">
              <div className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-white">
                <Check size={18} />
              </div>
              <div className="space-y-2">
                <p className="cap font-mono-spec text-[10px] font-medium text-[#7dd3fc]">
                  Brief Logged · {referenceCode}
                </p>
                <h3 className="font-serif-display font-semibold text-2xl text-white">
                  Your engineering inquiry has been received.
                </h3>
                <p className="font-sans-body text-sm leading-relaxed text-white/75">
                  Thank you for sharing your requirements for{' '}
                  <span className="text-white">{scope}</span> ({windowTarget}).
                  Your project summary has been recorded under reference{' '}
                  <span className="text-white">{referenceCode}</span> for{' '}
                  <span className="text-white">{email}</span>.
                </p>
              </div>

              <div className="border-t border-white/15 pt-5 space-y-2 font-mono-spec text-[11px] text-white/65">
                <div className="flex justify-between">
                  <span>SERVICE</span>
                  <span className="text-white">{scope}</span>
                </div>
                <div className="flex justify-between">
                  <span>PROJECT STAGE</span>
                  <span className="text-white">{windowTarget}</span>
                </div>
                <div className="flex justify-between">
                  <span>ENGAGEMENT TYPE</span>
                  <span className="text-white">{duration}</span>
                </div>
              </div>

              <div className="pt-4 flex gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="cap font-mono-spec text-[11px] px-6 py-3 bg-[#f4f7fa] text-[#0b1118] hover:bg-white transition-colors cursor-pointer"
                >
                  Return to Portfolio
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="cap font-mono-spec text-[11px] px-5 py-3 border border-white/25 text-white/85 hover:border-white transition-colors cursor-pointer"
                >
                  New Brief
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-7 space-y-6" noValidate>
              <div>
                <label className="cap block font-mono-spec text-[10px] text-white/60 mb-2">
                  Service Needed
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {ENGAGEMENTS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setScope(item)}
                      className={`text-left px-3.5 py-2.5 text-xs md:text-sm border transition-colors cursor-pointer ${
                        scope === item
                          ? 'border-white bg-white/10 text-white'
                          : 'border-white/15 text-white/70 hover:border-white/35'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="cap block font-mono-spec text-[10px] text-white/60 mb-2">
                    Project Stage
                  </label>
                  <div className="flex flex-col gap-2">
                    {WINDOWS.map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => setWindowTarget(w)}
                        className={`px-3.5 py-2 text-left font-mono-spec text-xs border transition-colors cursor-pointer ${
                          windowTarget === w
                            ? 'border-white bg-white/10 text-white'
                            : 'border-white/15 text-white/70 hover:border-white/35'
                        }`}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="horizon-duration"
                    className="cap block font-mono-spec text-[10px] text-white/60 mb-2"
                  >
                    Engagement Format
                  </label>
                  <select
                    id="horizon-duration"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full border border-white/20 bg-[#0d151e] px-3.5 py-2.5 font-mono-spec text-xs text-white focus:border-white focus:outline-none"
                  >
                    <option value="Scoped Project">Scoped Feature or MVP Build</option>
                    <option value="Full System">End-to-End Application Delivery</option>
                    <option value="Maintenance & Optimization">Maintenance &amp; Optimization</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="client-name"
                    className="cap block font-mono-spec text-[10px] text-white/60 mb-1.5"
                  >
                    Your Name &amp; Organization
                  </label>
                  <input
                    id="client-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name or company"
                    className="w-full border border-white/20 bg-transparent px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="client-email"
                    className="cap block font-mono-spec text-[10px] text-white/60 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="client-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full border border-white/20 bg-transparent px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="project-notes"
                    className="cap block font-mono-spec text-[10px] text-white/60 mb-1.5"
                  >
                    Requirements &amp; Project Idea
                  </label>
                  <textarea
                    id="project-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell us about the problem you are solving, key features, and technical goals."
                    className="w-full border border-white/20 bg-transparent px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none resize-none"
                  />
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="border border-amber-300/40 bg-amber-950/30 px-3.5 py-2.5 text-xs text-amber-100"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="cap w-full font-mono-spec text-[11px] py-3.5 bg-[#f4f7fa] text-[#0b1118] hover:bg-white transition-colors cursor-pointer"
              >
                Send Project Brief
              </button>
            </form>
          )}
        </div>

        <div className="mt-8 border-t border-white/10 pt-4 font-mono-spec text-[10px] tracking-[0.14em] text-white/45">
          CONQDEV · ENGINEERING IDEAS INTO REALITY
        </div>
      </aside>
    </div>
  );
}
