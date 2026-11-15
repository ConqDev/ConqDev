import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { RippleFilter } from './components/RippleFilter';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ReflectionSection } from './components/ReflectionSection';
import { HullSection } from './components/HullSection';
import { NumbersSection } from './components/NumbersSection';
import { AtriumSection } from './components/AtriumSection';
import { SalonSection } from './components/SalonSection';
import { SeaTrialsSection } from './components/SeaTrialsSection';
import { SeaTrialDrawer } from './components/SeaTrialDrawer';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import type { CaseStudyPlate } from './components/CaseStudyDrawer';
import { SiteFooter } from './components/SiteFooter';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [navTone, setNavTone] = useState<'ink' | 'light'>('ink');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [inquiryTopic, setInquiryTopic] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<CaseStudyPlate | null>(null);
  const [footerModalOpen, setFooterModalOpen] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const veilRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const lastToneRef = useRef<'ink' | 'light'>('ink');

  // Initialize Lenis smooth scroll + GSAP ScrollTrigger + Veil + Nav Ink Switching
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.config({ force3D: true });

    const lenis = new Lenis({
      lerp: prefersReduced ? 1 : 0.08,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    const updateVeilAndNav = () => {
      const stage = stageRef.current;
      const veil = veilRef.current;
      if (!stage) return;

      const sheets = Array.from(
        stage.querySelectorAll<HTMLElement>('[data-sheet]')
      );
      if (sheets.length === 0) return;

      // 1. Determine which sheet sits beneath the fixed 64px nav bar
      const probeY = 32;
      let activeTone: 'ink' | 'light' = 'ink';
      for (let i = sheets.length - 1; i >= 0; i--) {
        const rect = sheets[i].getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          activeTone = sheets[i].dataset.tone === 'light' ? 'light' : 'ink';
          break;
        }
      }
      if (activeTone !== lastToneRef.current) {
        lastToneRef.current = activeTone;
        setNavTone(activeTone);
      }

      // 2. Drive the dimming Veil between section i and incoming section i + 1
      if (veil) {
        let targetZ = 1;
        let targetOpacity = 0;
        const vh = window.innerHeight || 1;

        for (let i = 0; i < sheets.length - 1; i++) {
          const nextSheet = sheets[i + 1];
          const nextRect = nextSheet.getBoundingClientRect();
          if (nextRect.top > 0 && nextRect.top < vh) {
            const currentZ = Number(sheets[i].style.zIndex || (i + 1) * 2);
            targetZ = currentZ + 1;
            const progress = 1 - nextRect.top / vh;
            targetOpacity = Math.min(0.55, Math.max(0, progress * 0.55));
            break;
          }
        }

        veil.style.zIndex = String(targetZ);
        veil.style.opacity = targetOpacity.toFixed(3);
      }
    };

    const onScroll = () => {
      ScrollTrigger.update();
      updateVeilAndNav();
    };

    lenis.on('scroll', onScroll);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    updateVeilAndNav();
    window.addEventListener('resize', updateVeilAndNav);
    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
      updateVeilAndNav();
    });

    return () => {
      window.removeEventListener('resize', updateVeilAndNav);
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis scroll whenever any drawer is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (drawerOpen || selectedProject || footerModalOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [drawerOpen, selectedProject, footerModalOpen]);

  // IntersectionObserver for .rv reveal blocks (translateY 20px -> 0, opacity 0 -> 1)
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.rv'));
    if (elements.length === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      elements.forEach((el) => el.classList.add('is-in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -6% 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    const stage = stageRef.current;
    if (!target || !stage) return;

    let flowY = stage.offsetTop;
    const children = Array.from(stage.children) as HTMLElement[];
    for (const child of children) {
      if (child === target) break;
      flowY += child.offsetHeight;
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(flowY, { duration: 1.1 });
    } else {
      window.scrollTo({ top: flowY, behavior: 'smooth' });
    }
  }, []);

  const handleEnquireFromCaseStudy = useCallback((projectTitle: string) => {
    setSelectedProject(null);
    setInquiryTopic(projectTitle);
    setDrawerOpen(true);
  }, []);

  const handleEnquireFromService = useCallback((serviceTitle: string) => {
    setInquiryTopic(serviceTitle);
    setDrawerOpen(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--g-hero)]">
      {/* Global SVG #ripple filter */}
      <RippleFilter />

      {/* Fixed Navigation (z-40) */}
      <Navbar
        tone={navTone}
        onNavigate={handleNavigate}
        onOpenInquiry={() => {
          setInquiryTopic(null);
          setDrawerOpen(true);
        }}
      />

      {/* Fixed 100vh Dimming Veil between sticky sheets i and i+1 */}
      <div
        ref={veilRef}
        aria-hidden="true"
        className="etale-veil"
        style={{ zIndex: 1, opacity: 0 }}
      />

      {/* Sticky Sheet Stack (z-index increments by 2: 2, 4, 6, 8, 10, 12, 14) */}
      <main ref={stageRef} className="sheet-stage">
        <HeroSection
          zIndex={2}
          onStartProject={() => {
            setInquiryTopic(null);
            setDrawerOpen(true);
          }}
          onExploreWork={() => handleNavigate('work')}
        />
        <ReflectionSection zIndex={4} />
        <HullSection zIndex={6} />
        <NumbersSection
          zIndex={8}
          onSelectProject={(project) => setSelectedProject(project)}
          onScrollToY={(y) => {
            if (lenisRef.current) {
              lenisRef.current.scrollTo(y, { duration: 1.2 });
            } else {
              window.scrollTo({ top: y, behavior: 'smooth' });
            }
          }}
        />
        <AtriumSection zIndex={10} />
        <SalonSection zIndex={12} onSelectService={handleEnquireFromService} />
        <SeaTrialsSection
          zIndex={14}
          onOpenInquiry={() => {
            setInquiryTopic(null);
            setDrawerOpen(true);
          }}
          onNavigateTop={() => handleNavigate('hero')}
        />
      </main>

      {/* Site Footer */}
      <SiteFooter
        onNavigate={handleNavigate}
        onOpenInquiry={() => {
          setInquiryTopic(null);
          setDrawerOpen(true);
        }}
        onModalOpenChange={setFooterModalOpen}
      />

      {/* Case Study Architecture Inspector Drawer */}
      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onEnquireProject={handleEnquireFromCaseStudy}
      />

      {/* Commission & Project Inquiry Drawer */}
      <SeaTrialDrawer
        open={drawerOpen}
        initialTopic={inquiryTopic}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}
