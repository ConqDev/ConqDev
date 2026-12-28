import { useEffect, useRef } from 'react';

interface CanvasMotionPlateProps {
  mode: 'numeral';
  variant: string;
  stillSrc: string;
  active: boolean;
  className?: string;
}

export function CanvasMotionPlate({
  active,
  className = '',
}: CanvasMotionPlateProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const start = performance.now();

    const resize = () => {
      canvas.width = canvas.clientWidth || 640;
      canvas.height = canvas.clientHeight || 480;
    };
    resize();

    const draw = (now: number) => {
      const t = (now - start) * 0.001;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Subtle architectural light sweep matching the original dark plates
      const x = ((Math.sin(t * 0.45) + 1) * 0.5) * w;
      const grad = ctx.createLinearGradient(x - 160, 0, x + 160, h);
      grad.addColorStop(0, 'rgba(125, 211, 252, 0)');
      grad.addColorStop(0.5, 'rgba(125, 211, 252, 0.09)');
      grad.addColorStop(1, 'rgba(125, 211, 252, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  );
}
