import { useEffect, useRef, useState } from 'react';

interface CanvasMotionPlateProps {
  mode: 'hero' | 'numeral';
  variant?: '14' | '0' | '60';
  stillSrc: string;
  active: boolean;
  className?: string;
}

export function CanvasMotionPlate({
  mode,
  variant = '14',
  stillSrc,
  active,
  className = '',
}: CanvasMotionPlateProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [readyToFade, setReadyToFade] = useState(false);
  const [inViewport, setInViewport] = useState(mode === 'hero');

  // Preload underlying image into offscreen Image
  useEffect(() => {
    const img = new Image();
    img.src = stillSrc;
    img.onload = () => {
      imgRef.current = img;
    };
  }, [stillSrc]);

  // Pause rendering whenever canvas leaves viewport to keep scroll 60fps
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInViewport(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: '100px 0px 100px 0px', threshold: 0.01 }
    );
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setReadyToFade(false);
      return;
    }

    if (!active || !inViewport) {
      if (!active) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        setReadyToFade(false);
      }
      return;
    }

    let rafId = 0;
    const startTime = performance.now();
    let lastRender = 0;
    let frameCount = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      // Keep canvas resolution crisp yet lightweight for smooth scroll compositing
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const w = Math.max(2, Math.floor(rect.width * dpr));
      const h = Math.max(2, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const renderFrame = (now: number) => {
      // ~30fps cap for ambient water/light overlays preserves full GPU budget for scroll
      if (now - lastRender < 32) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }
      lastRender = now;

      const t = (now - startTime) * 0.001;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      if (mode === 'hero') {
        const img = imgRef.current;
        if (img && img.complete && img.naturalWidth > 0) {
          const imgRatio = img.naturalWidth / img.naturalHeight;
          const canvasRatio = w / h;
          let dw = w;
          let dh = h;
          let dx = 0;
          let dy = 0;
          if (canvasRatio > imgRatio) {
            dw = w;
            dh = w / imgRatio;
            dy = (h - dh) * 0.5;
          } else {
            dh = h;
            dw = h * imgRatio;
            dx = (w - dw) * 0.5;
          }

          const waterY = Math.floor(h * 0.56);
          ctx.drawImage(img, dx, dy, dw, dh);

          // Gentle horizontal water shimmer across lower half
          ctx.save();
          ctx.beginPath();
          ctx.rect(0, waterY, w, h - waterY);
          ctx.clip();

          const bands = 14;
          const bandH = (h - waterY) / bands;
          for (let b = 0; b < bands; b++) {
            const yPos = waterY + b * bandH;
            const depth = b / bands;
            const shiftX = Math.sin(t * 0.85 + b * 0.65) * (1.0 + depth * 2.5);
            ctx.globalAlpha = 0.2;
            ctx.drawImage(
              canvas,
              0,
              yPos,
              w,
              Math.ceil(bandH + 1),
              shiftX,
              yPos,
              w,
              Math.ceil(bandH + 1)
            );
          }
          ctx.restore();

          const glintX = w * (0.5 + Math.sin(t * 0.18) * 0.12);
          const grad = ctx.createRadialGradient(
            glintX,
            waterY + h * 0.12,
            0,
            glintX,
            waterY + h * 0.12,
            w * 0.42
          );
          grad.addColorStop(0, 'rgba(232, 242, 250, 0.14)');
          grad.addColorStop(0.55, 'rgba(182, 207, 228, 0.05)');
          grad.addColorStop(1, 'rgba(159, 187, 212, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, waterY - h * 0.05, w, h - waterY + h * 0.05);
        }
      } else {
        const img = imgRef.current;
        if (img && img.complete && img.naturalWidth > 0) {
          const zoom = 1 + Math.min(t * 0.007, 0.05);
          const imgRatio = img.naturalWidth / img.naturalHeight;
          const canvasRatio = w / h;
          let dw = w * zoom;
          let dh = h * zoom;
          if (canvasRatio > imgRatio) {
            dh = dw / imgRatio;
          } else {
            dw = dh * imgRatio;
          }
          const dx = (w - dw) * 0.5 + Math.sin(t * 0.28) * (w * 0.007);
          const dy = (h - dh) * 0.5;
          ctx.drawImage(img, dx, dy, dw, dh);
        }

        if (variant === '14') {
          const sweepX = ((t * 0.14) % 1.4 - 0.2) * w;
          const beam = ctx.createLinearGradient(sweepX - w * 0.25, 0, sweepX + w * 0.25, h);
          beam.addColorStop(0, 'rgba(255, 252, 244, 0)');
          beam.addColorStop(0.5, 'rgba(255, 250, 238, 0.16)');
          beam.addColorStop(1, 'rgba(255, 252, 244, 0)');
          ctx.fillStyle = beam;
          ctx.fillRect(0, 0, w, h);
        } else if (variant === '0') {
          const cx = w * 0.52;
          const cy = h * 0.54;
          for (let r = 0; r < 3; r++) {
            const phase = (t * 0.22 + r * 0.33) % 1;
            const rx = w * (0.04 + phase * 0.34);
            const ry = rx * 0.28;
            ctx.strokeStyle = `rgba(225, 238, 248, ${(1 - phase) * 0.24})`;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
            ctx.stroke();
          }
        } else if (variant === '60') {
          for (let m = 0; m < 2; m++) {
            const mx = ((t * (14 + m * 6) + m * w * 0.4) % (w * 1.4)) - w * 0.2;
            const my = h * (0.3 + m * 0.22);
            const mist = ctx.createRadialGradient(mx, my, 0, mx, my, w * 0.32);
            mist.addColorStop(0, 'rgba(226, 236, 244, 0.12)');
            mist.addColorStop(1, 'rgba(226, 236, 244, 0)');
            ctx.fillStyle = mist;
            ctx.fillRect(0, 0, w, h);
          }
        }
      }

      frameCount += 1;
      if (frameCount === 2) {
        setReadyToFade(true);
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active, inViewport, mode, variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none transition-opacity duration-700 ease-out ${
        readyToFade && active ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    />
  );
}
