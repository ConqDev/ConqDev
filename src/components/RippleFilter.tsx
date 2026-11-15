import { useEffect, useRef } from 'react';

export function RippleFilter() {
  const turbRef = useRef<SVGFETurbulenceElement | null>(null);

  useEffect(() => {
    const el = turbRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.setAttribute('baseFrequency', '0.0025 0.035');
      return;
    }

    let rafId = 0;
    let lastTick = 0;
    let isVisible = false;
    const start = performance.now();

    // Throttle SVG feTurbulence updates (~16fps) and only animate when #architecture is near viewport
    const tick = (now: number) => {
      if (!isVisible) return;
      if (now - lastTick >= 60) {
        lastTick = now;
        const elapsed = (now - start) * 0.001;
        const osc = (Math.sin(elapsed * 0.85) + 1) * 0.5;
        const freqY = (0.035 + osc * 0.007).toFixed(4);
        el.setAttribute('baseFrequency', `0.0025 ${freqY}`);
      }
      rafId = requestAnimationFrame(tick);
    };

    const target = document.getElementById('architecture');
    if (!target) {
      isVisible = true;
      rafId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const nextVisible = Boolean(entry?.isIntersecting);
        if (nextVisible && !isVisible) {
          isVisible = true;
          rafId = requestAnimationFrame(tick);
        } else if (!nextVisible && isVisible) {
          isVisible = false;
          cancelAnimationFrame(rafId);
        }
      },
      { rootMargin: '150px 0px 150px 0px', threshold: 0.01 }
    );

    observer.observe(target);

    return () => {
      isVisible = false;
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <svg
      aria-hidden="true"
      className="fixed w-0 h-0 pointer-events-none overflow-hidden"
    >
      <defs>
        <filter id="ripple" x="-4%" y="-6%" width="108%" height="112%">
          <feTurbulence
            ref={turbRef}
            type="fractalNoise"
            baseFrequency="0.0025 0.035"
            numOctaves={1}
            seed={7}
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale={6}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <filter
          id="conq-mark-ink"
          colorInterpolationFilters="sRGB"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
        >
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.043  0 0 0 0 0.071  0 0 0 0 0.110  1 0 0 0 0"
          />
        </filter>
        <filter
          id="conq-mark-light"
          colorInterpolationFilters="sRGB"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
        >
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.973  0 0 0 0 0.980  0 0 0 0 0.988  1 0 0 0 0"
          />
        </filter>
      </defs>
    </svg>
  );
}
