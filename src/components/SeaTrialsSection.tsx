import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Mail } from 'lucide-react';
import { etaleMedia } from '../assets/etaleMedia';

gsap.registerPlugin(ScrollTrigger);

interface SeaTrialsSectionProps {
  zIndex: number;
  onOpenInquiry: () => void;
  onNavigateTop: () => void;
}

const CONTACT_EMAIL = 'conqdev1@gmail.com';

const INDUSTRIES = [
  {
    name: 'Automotive & Workshops',
    note: 'Booking portals, job-card tracking, customer reminders, and parts workflows.',
  },
  {
    name: 'Healthcare',
    note: 'Appointment flows, intake automation, staff portals, and administrative systems.',
  },
  {
    name: 'Education',
    note: 'Admissions pipelines, learning portals, and student communication workflows.',
  },
  {
    name: 'Retail & E-commerce',
    note: 'Storefronts, CRM-linked follow-ups, order tracking, and inventory sync.',
  },
  {
    name: 'Manufacturing',
    note: 'Custom ERP modules, production tracking, supplier coordination, and reporting.',
  },
  {
    name: 'Professional Services',
    note: 'B2B lead generation, client onboarding automation, and custom CRM systems.',
  },
  {
    name: 'Logistics',
    note: 'Dispatch and shipment tracking, automated notifications, and warehouse integrations.',
  },
  {
    name: 'Startups & Tech',
    note: 'MVP builds, SaaS platforms, AI product features, and acquisition systems.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'What services does ConqDev provide?',
    a: 'AI growth and customer acquisition, digital product development (mobile apps, websites, web apps, SaaS, UI/UX design), and enterprise software solutions (ERP, CRM, custom software, integrations, and workflow automation).',
  },
  {
    q: 'Do you develop custom mobile applications?',
    a: 'Yes. We design and build custom Android and iOS applications tailored to your product requirements and backend integrations.',
  },
  {
    q: 'Can you build SaaS products?',
    a: 'Yes. We build scalable subscription-based software products with authentication, role-based access, and maintainable cloud architecture.',
  },
  {
    q: 'Do you provide ERP and CRM solutions?',
    a: 'Yes. We develop custom ERP and CRM systems and integrate existing CRM platforms into your sales and operations workflows.',
  },
  {
    q: 'Can you integrate AI into existing business systems?',
    a: 'Yes. We connect AI capabilities through APIs to automate intake, qualification, routing, and repetitive operational workflows.',
  },
  {
    q: 'Do you work with startups and small businesses?',
    a: 'Yes. We serve startups, SMBs, B2B companies, entrepreneurs, and growing enterprises.',
  },
  {
    q: 'How does your project development process work?',
    a: 'Six clear steps: Discover, Strategize, Design, Develop, Test & Launch, and Support & Improve.',
  },
  {
    q: 'How is project pricing determined?',
    a: 'Flexible, project-based pricing. Every project is evaluated based on requirements, complexity, and scope.',
  },
  {
    q: 'Do you provide post-launch support?',
    a: 'Yes. Ongoing improvements and technical assistance are provided according to the agreed engagement.',
  },
  {
    q: 'How can I start a project with ConqDev?',
    a: 'Submit the project inquiry form via Discuss Your Project or email conqdev1@gmail.com with a summary of your requirements.',
  },
];

export function SeaTrialsSection({
  zIndex,
  onOpenInquiry,
  onNavigateTop,
}: SeaTrialsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLImageElement | null>(null);
  const rocksRef = useRef<HTMLImageElement | null>(null);
  const [activeTab, setActiveTab] = useState<'industries' | 'faq'>('industries');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const rocks = rocksRef.current;
    if (!section || !bg || !rocks) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bg,
        { yPercent: -5, scale: 1.08 },
        {
          yPercent: 4,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        rocks,
        { yPercent: 6, scale: 1.06 },
        {
          yPercent: -2,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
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
      id="contact"
      data-sheet="6"
      data-tone="light"
      className="sheet sea-trials relative flex min-h-[100svh] flex-col justify-between bg-[var(--g-trials)] text-[var(--light)]"
      style={{ zIndex }}
    >
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={bgRef}
          src={etaleMedia.frameBg}
          alt="ConqDev software engineering studio backdrop"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center will-change-transform opacity-40"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          ref={rocksRef}
          src={etaleMedia.frameRocks}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="rocks-mask h-full w-full object-cover object-center will-change-transform opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#05080d]/96 via-[#070c14]/82 to-[#05080d]/94"
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-between px-6 pt-[calc(var(--nav)+3.5svh)] pb-8 md:px-12">
        <div className="w-full">
          {/* Top Final CTA Header */}
          <div className="mx-auto max-w-3xl text-center">
            <p className="cap font-mono-spec text-[11px] font-medium text-[#7dd3fc]">
              06 · Solutions, FAQ &amp; Contact
            </p>
            <h2 className="mt-2.5 font-serif-display text-[clamp(2rem,3.8vw,3.3rem)] font-semibold leading-[1.08] tracking-tight text-balance">
              Have an Idea? Let&rsquo;s Build Something That Matters.
            </h2>
            <p className="mx-auto mt-3 max-w-xl font-sans-body text-[14.5px] leading-[1.65] text-white/80">
              Whether you&rsquo;re looking to grow your business, automate
              operations, or build your next digital product, ConqDev is ready
              to help.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={onOpenInquiry}
                className="cap font-mono-spec text-[11px] px-6 py-3 bg-[#f4f7fa] text-[#0b1118] hover:bg-white transition-colors cursor-pointer"
              >
                Start a Project
              </button>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                  'Project Inquiry — ConqDev'
                )}`}
                className="cap inline-flex items-center gap-2 font-mono-spec text-[11px] px-5 py-3 border border-white/35 bg-[#091017]/50 text-white hover:border-white transition-colors"
              >
                <Mail size={14} aria-hidden="true" />
                <span>Email ConqDev</span>
              </a>
              <button
                type="button"
                onClick={onNavigateTop}
                className="cap font-mono-spec text-[11px] px-5 py-3 border border-white/20 text-white/75 hover:border-white/50 hover:text-white transition-colors cursor-pointer"
              >
                Back to Top
              </button>
            </div>
          </div>

          {/* Toggleable Industries / FAQ panel inside exact original glass language */}
          <div className="mt-8 border-t border-white/15 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex gap-2" role="tablist" aria-label="Industries and FAQ">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'industries'}
                  onClick={() => setActiveTab('industries')}
                  className={`cap font-mono-spec text-[10px] px-3.5 py-2 border transition-colors cursor-pointer ${
                    activeTab === 'industries'
                      ? 'border-white bg-white text-[#0b1118]'
                      : 'border-white/25 text-white/75 hover:border-white/55 hover:text-white'
                  }`}
                >
                  Industries We Serve (8)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'faq'}
                  onClick={() => setActiveTab('faq')}
                  className={`cap font-mono-spec text-[10px] px-3.5 py-2 border transition-colors cursor-pointer ${
                    activeTab === 'faq'
                      ? 'border-white bg-white text-[#0b1118]'
                      : 'border-white/25 text-white/75 hover:border-white/55 hover:text-white'
                  }`}
                >
                  FAQ (10)
                </button>
              </div>

              <p className="font-mono-spec text-[10px] tracking-[0.12em] text-white/55 uppercase">
                Client stories published as verified engagements become available
              </p>
            </div>

            {activeTab === 'industries' ? (
              <div className="mt-5 grid grid-cols-1 gap-3 text-left sm:grid-cols-2 lg:grid-cols-4">
                {INDUSTRIES.map((item) => (
                  <div
                    key={item.name}
                    className="border border-white/15 bg-white/[0.04] p-4 backdrop-blur-md"
                  >
                    <h3 className="font-serif-display font-semibold text-sm text-white">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 font-sans-body text-xs leading-relaxed text-slate-300">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-5 grid grid-cols-1 gap-x-8 md:grid-cols-2 border-t border-white/12">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q} className="border-b border-white/12">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-3 py-3 text-left cursor-pointer"
                      >
                        <span className="font-sans-body text-xs md:text-[13px] font-medium text-white">
                          {item.q}
                        </span>
                        <ChevronDown
                          size={14}
                          aria-hidden="true"
                          className={`shrink-0 text-[#7dd3fc] transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-3 font-sans-body text-xs leading-relaxed text-slate-300">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
