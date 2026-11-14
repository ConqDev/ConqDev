import { useState } from 'react';
import type { FormEvent } from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import { ENGAGEMENT_MODELS, GITHUB_LINKS } from '../data/conqdevData';

export function EngagementSection() {
  const [selectedModel, setSelectedModel] = useState<string>(ENGAGEMENT_MODELS[0].title);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please provide your name or engineering team.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (!brief.trim()) {
      setError('Please share a brief note about your delivery or quality goals.');
      return;
    }

    setError(null);
    setSubmittedRef(`CD-${Math.floor(1000 + Math.random() * 8999)}`);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setName('');
    setEmail('');
    setBrief('');
    setError(null);
  };

  return (
    <>
      <section id="contact" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Column: Engagement Models */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="text-xs font-semibold tracking-wide text-blue-700">
                  Start an Engagement
                </div>
                <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-tight text-slate-900 text-balance">
                  Ship faster without trading away release trust.
                </h2>
                <p className="mt-3 text-sm leading-[1.65] text-slate-600">
                  Tell us where friction slows down your releases. Both founders
                  review every inquiry directly and respond within one business
                  day.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                {ENGAGEMENT_MODELS.map((model) => {
                  const isSelected = selectedModel === model.title;
                  return (
                    <button
                      key={model.title}
                      type="button"
                      onClick={() => setSelectedModel(model.title)}
                      className={`w-full text-left rounded-xl border p-4 transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-blue-700 bg-blue-50/40'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-900">
                          {model.title}
                        </span>
                        <span className="font-mono-tabular text-xs text-slate-500">
                          {model.duration}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {model.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Validated Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-7 lg:p-9">
                {submittedRef ? (
                  <div className="space-y-5 py-6">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-700 text-white">
                      <Check size={18} />
                    </div>
                    <div>
                      <div className="font-mono-tabular text-xs text-slate-500">
                        Brief Logged · {submittedRef}
                      </div>
                      <h3 className="mt-1 text-xl font-bold text-slate-900">
                        Discovery request received.
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        Thank you, {name}. We will reply to{' '}
                        <span className="font-medium text-slate-900">{email}</span>{' '}
                        shortly with proposed times to discuss your{' '}
                        <span className="font-medium text-slate-900">
                          {selectedModel}
                        </span>{' '}
                        scope.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-2 text-xs font-semibold text-slate-900 bg-white border border-slate-300 hover:border-slate-400 rounded-md transition-colors cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                      <span className="text-sm font-semibold text-slate-900">
                        Project &amp; Architecture Brief
                      </span>
                      <span className="font-mono-tabular text-xs text-slate-500">
                        {selectedModel}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="conq-name"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Name &amp; Organization
                        </label>
                        <input
                          id="conq-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Elena Vance · Northstar Systems"
                          className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="conq-email"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Work Email
                        </label>
                        <input
                          id="conq-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="elena@northstar.io"
                          className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="conq-brief"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Engineering Context &amp; Goals
                      </label>
                      <textarea
                        id="conq-brief"
                        rows={4}
                        value={brief}
                        onChange={(e) => setBrief(e.target.value)}
                        placeholder="Describe your current release pipeline, test reliability challenges, or developer tooling goals..."
                        className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none resize-none"
                      />
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700"
                      >
                        {error}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <span className="text-xs text-slate-500">
                        Direct response from ConqDev founders.
                      </span>
                      <button
                        type="submit"
                        className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Request Discovery Call
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-[#F8FAFC] py-8">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-slate-900">ConqDev</span>
            <span aria-hidden="true">·</span>
            <span>Quality engineering for resilient software.</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={GITHUB_LINKS.org}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-slate-900 transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
            <a
              href={GITHUB_LINKS.repositories}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 transition-colors"
            >
              Repositories
            </a>
            <a
              href={GITHUB_LINKS.discussions}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 transition-colors"
            >
              Discussions
            </a>
            <span>© 2026 ConqDev</span>
          </div>
        </div>
      </footer>
    </>
  );
}
