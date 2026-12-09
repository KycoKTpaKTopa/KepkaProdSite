import { useEffect, useRef } from 'react';

interface PillarGridProps {
  className?: string;
}

export default function PillarGrid({ className = '' }: PillarGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let animationFrameId = 0;
    let inView = true;
    let width = 0;
    let height = 0;
    let time = Math.random() * 100;
    const mouse = { x: -1000, y: -1000 };

    const radius = 22;
    const xSpacing = radius * Math.sqrt(3);
    const ySpacing = radius * 1.5;

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const drawHexPillar = (centerX: number, centerY: number, h: number) => {
      const topY = centerY - h;

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.lineWidth = 1;

      // Top hex face
      ctx.fillStyle = '#27272A';
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        const px = centerX + radius * Math.cos(angle);
        const py = topY + radius * Math.sin(angle);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Left vertical face
      ctx.fillStyle = '#18181B';
      ctx.beginPath();
      ctx.moveTo(centerX - (radius * Math.sqrt(3)) / 2, topY + radius / 2);
      ctx.lineTo(centerX, topY + radius);
      ctx.lineTo(centerX, centerY + radius);
      ctx.lineTo(centerX - (radius * Math.sqrt(3)) / 2, centerY + radius / 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Right vertical face
      ctx.fillStyle = '#1F1F23';
      ctx.beginPath();
      ctx.moveTo(centerX, topY + radius);
      ctx.lineTo(centerX + (radius * Math.sqrt(3)) / 2, topY + radius / 2);
      ctx.lineTo(centerX + (radius * Math.sqrt(3)) / 2, centerY + radius / 2);
      ctx.lineTo(centerX, centerY + radius);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    };

    const render = () => {
      time += 0.02;

      ctx.fillStyle = '#09090B';
      ctx.fillRect(0, 0, width, height);

      const cols = Math.ceil(width / xSpacing) + 2;
      const rows = Math.ceil(height / ySpacing) + 4;

      for (let r = -2; r < rows; r++) {
        for (let c = -1; c < cols; c++) {
          const x = c * xSpacing + (r % 2 === 0 ? 0 : xSpacing / 2);
          const y = r * ySpacing;

          const wave = Math.sin(c * 0.4 + r * 0.4 + time) * 12 + 10;

          const dx = mouse.x - x;
          const dy = mouse.y - y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          let mouseElevation = 0;
          if (dist < 180) {
            mouseElevation = (1 - dist / 180) * 32;
          }

          drawHexPillar(x, y, wave + mouseElevation);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    const start = () => {
      if (!animationFrameId) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const stop = () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    handleResize();
    render();

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView) start();
        else stop();
      },
      { threshold: 0 }
    );
    observer.observe(container);

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else if (inView) start();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden select-none bg-zinc-950 ${className}`}
    >
      <canvas ref={canvasRef} className="absolute inset-0 block cursor-default" />
    </div>
  );
}
