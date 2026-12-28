import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { X, Check, Mail, ExternalLink } from 'lucide-react';

interface SeaTrialDrawerProps {
  open: boolean;
  initialTopic?: string | null;
  onClose: () => void;
}

const CONTACT_EMAIL = 'conqdev1@gmail.com';
const FORMSPREE_FORM_ID =
  (import.meta.env.VITE_FORMSPREE_FORM_ID as string | undefined)?.trim() || 'moewreny';
const INSTAGRAM_URL = (import.meta.env.VITE_INSTAGRAM_URL as string | undefined)?.trim() || '';

const SERVICE_OPTIONS = [
  'AI & Business Automation',
  'B2B Growth & Lead Generation',
  'Mobile App Development',
  'Website Development',
  'SaaS Development',
  'ERP Development',
  'CRM Development',
  'Other',
];

const TOPIC_MAP: Record<string, string> = {
  'B2B Lead Generation': 'B2B Growth & Lead Generation',
  'Customer Acquisition': 'B2B Growth & Lead Generation',
  'Sales Pipeline Automation': 'AI & Business Automation',
  'CRM Integration': 'CRM Development',
  'AI-Powered Business Automation': 'AI & Business Automation',
  'Mobile App Development': 'Mobile App Development',
  'Website Development': 'Website Development',
  'Web Application Development': 'Other',
  'SaaS Development': 'SaaS Development',
  'UI/UX Design': 'Other',
  'ERP Development': 'ERP Development',
  'CRM Development': 'CRM Development',
  'Custom Business Software': 'Other',
  'System Integration': 'AI & Business Automation',
  'Workflow Automation': 'AI & Business Automation',
};

export function SeaTrialDrawer({
  open,
  initialTopic,
  onClose,
}: SeaTrialDrawerProps) {
  const [state, handleFormspreeSubmit, resetFormspree] = useForm(FORMSPREE_FORM_ID);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [budget, setBudget] = useState('To be discussed');
  const [message, setMessage] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (!initialTopic) return;
    const mapped = TOPIC_MAP[initialTopic];
    if (mapped) {
      setService(mapped);
    }
    setMessage(`Interested in: ${initialTopic}\n`);
  }, [initialTopic]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setValidationError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setValidationError('Please enter a valid business email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setValidationError('Please share a brief description of your project.');
      return;
    }

    setValidationError(null);
    await handleFormspreeSubmit(e);
  };

  const handleReset = () => {
    resetFormspree();
    setFullName('');
    setEmail('');
    setCompany('');
    setService(SERVICE_OPTIONS[0]);
    setBudget('To be discussed');
    setMessage('');
    setValidationError(null);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="commission-drawer-title"
    >
      <div
        className="fixed inset-0 bg-[#05090e]/65 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <aside className="relative z-10 flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-white/15 bg-[#0c131b]/96 p-7 text-[#f4f7fa] backdrop-blur-xl md:p-10">
        <div>
          <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-5">
            <div>
              <p className="cap font-mono-spec text-[10px] font-medium text-[#7dd3fc]">
                CONQDEV · {CONTACT_EMAIL}
              </p>
              <h2
                id="commission-drawer-title"
                className="mt-1.5 font-serif-display font-semibold text-2xl md:text-3xl text-white"
              >
                Discuss Your Project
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

          {state.succeeded ? (
            <div className="mt-8 space-y-5">
              <div className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-white">
                <Check size={18} />
              </div>
              <div className="space-y-2">
                <p className="cap font-mono-spec text-[10px] font-medium text-[#7dd3fc]">
                  Inquiry Submitted
                </p>
                <h3 className="font-serif-display font-semibold text-2xl text-white">
                  Thanks for reaching out.
                </h3>
                <p className="font-sans-body text-sm leading-relaxed text-white/75">
                  Your inquiry regarding <span className="text-white">{service}</span> has
                  been sent to ConqDev. We will review your requirements and respond to{' '}
                  <span className="text-white">{email}</span>.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="cap font-mono-spec text-[11px] px-5 py-3 bg-[#f4f7fa] text-[#0b1118] hover:bg-white transition-colors cursor-pointer"
                >
                  Return to Site
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="cap font-mono-spec text-[11px] px-5 py-3 border border-white/25 text-white/85 hover:border-white transition-colors cursor-pointer"
                >
                  New Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              {/* Formspree spam honeypot field */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />
              {/* Helpful email subject line for Formspree notifications */}
              <input
                type="hidden"
                name="_subject"
                value={`ConqDev Inquiry: ${service}${fullName.trim() ? ` — ${fullName.trim()}` : ''}`}
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="drawer-name" className="cap block font-mono-spec text-[10px] text-white/60 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="drawer-name"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (validationError) setValidationError(null);
                    }}
                    placeholder="Your name"
                    className="w-full border border-white/20 bg-transparent px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none"
                  />
                  <ValidationError
                    prefix="Full Name"
                    field="fullName"
                    errors={state.errors}
                    className="mt-1 block text-xs text-amber-200"
                  />
                </div>
                <div>
                  <label htmlFor="drawer-email" className="cap block font-mono-spec text-[10px] text-white/60 mb-1.5">
                    Business Email *
                  </label>
                  <input
                    id="drawer-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (validationError) setValidationError(null);
                    }}
                    placeholder="name@company.com"
                    className="w-full border border-white/20 bg-transparent px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none"
                  />
                  <ValidationError
                    prefix="Email"
                    field="email"
                    errors={state.errors}
                    className="mt-1 block text-xs text-amber-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="drawer-company" className="cap block font-mono-spec text-[10px] text-white/60 mb-1.5">
                    Company Name
                  </label>
                  <input
                    id="drawer-company"
                    name="company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company or team"
                    className="w-full border border-white/20 bg-transparent px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="drawer-service" className="cap block font-mono-spec text-[10px] text-white/60 mb-1.5">
                    Service Required
                  </label>
                  <select
                    id="drawer-service"
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full border border-white/20 bg-[#0d151e] px-3.5 py-2.5 text-xs text-white focus:border-white focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="drawer-budget" className="cap block font-mono-spec text-[10px] text-white/60 mb-1.5">
                  Estimated Budget (optional)
                </label>
                <select
                  id="drawer-budget"
                  name="budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full border border-white/20 bg-[#0d151e] px-3.5 py-2.5 text-xs text-white focus:border-white focus:outline-none"
                >
                  <option value="To be discussed">To be discussed</option>
                  <option value="Discovery / Small Automation Scope">Discovery / Small Automation Scope</option>
                  <option value="Mid-Sized Web or App Build">Mid-Sized Web or App Build</option>
                  <option value="Full SaaS / ERP / CRM System">Full SaaS / ERP / CRM System</option>
                </select>
              </div>

              <div>
                <label htmlFor="drawer-desc" className="cap block font-mono-spec text-[10px] text-white/60 mb-1.5">
                  Project Description *
                </label>
                <textarea
                  id="drawer-desc"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (validationError) setValidationError(null);
                  }}
                  placeholder="Share your goals, workflows, or product idea."
                  className="w-full border border-white/20 bg-transparent px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none resize-none"
                />
                <ValidationError
                  prefix="Message"
                  field="message"
                  errors={state.errors}
                  className="mt-1 block text-xs text-amber-200"
                />
              </div>

              {validationError && (
                <p role="alert" className="border border-amber-300/40 bg-amber-950/30 px-3.5 py-2.5 text-xs text-amber-100">
                  {validationError}
                </p>
              )}

              <ValidationError
                errors={state.errors}
                className="border border-amber-300/40 bg-amber-950/30 px-3.5 py-2.5 text-xs text-amber-100"
              />

              <button
                type="submit"
                disabled={state.submitting}
                className="cap w-full font-mono-spec text-[11px] py-3.5 bg-[#f4f7fa] text-[#0b1118] hover:bg-white disabled:opacity-60 transition-colors cursor-pointer"
              >
                {state.submitting ? 'Sending Inquiry...' : 'Send Project Inquiry'}
              </button>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-[11px] text-white/60">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Project Inquiry — ConqDev')}`}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Mail size={12} aria-hidden="true" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
                <a
                  href={
                    INSTAGRAM_URL ||
                    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('DM for Projects — ConqDev')}`
                  }
                  target={INSTAGRAM_URL ? '_blank' : undefined}
                  rel={INSTAGRAM_URL ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1 text-[#7dd3fc] hover:text-white transition-colors"
                >
                  <span>DM for Projects</span>
                  {INSTAGRAM_URL && <ExternalLink size={11} aria-hidden="true" />}
                </a>
              </div>
            </form>
          )}
        </div>

        <div className="mt-8 border-t border-white/10 pt-4 font-mono-spec text-[10px] tracking-[0.14em] text-white/45">
          CONQDEV · BUILD SMARTER. AUTOMATE FASTER. GROW BIGGER.
        </div>
      </aside>
    </div>
  );
}
