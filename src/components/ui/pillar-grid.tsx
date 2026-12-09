import React, { useEffect, useRef } from "react";

export interface PillarGridProps {
  className?: string;
}

export function PillarGrid({ className = "" }: PillarGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let animationFrameId: number | undefined;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const mouse = { x: -1000, y: -1000 };

    const handleResize = () => {
      const parent = canvas.parentElement;
      const dpr = 1;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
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

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    handleResize();
    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    let time = 0;

    const render = () => {
      animationFrameId = requestAnimationFrame(render);
      if (!isVisible || document.hidden) return;

      time += 0.02;

      ctx.fillStyle = "#09090B";
      ctx.fillRect(0, 0, width, height);

      const radius = 24;
      const xSpacing = radius * Math.sqrt(3);
      const ySpacing = radius * 1.5;

      const cols = Math.ceil(width / xSpacing) + 2;
      const rows = Math.ceil(height / ySpacing) + 4;

      const drawHexPillar = (centerX: number, centerY: number, h: number) => {
        const topY = centerY - h;

        // Top Hex Face
        ctx.fillStyle = "#18181B";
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

        // Left Vertical Face
        ctx.fillStyle = "#111113";
        ctx.beginPath();
        ctx.moveTo(centerX - (radius * Math.sqrt(3)) / 2, topY + radius / 2);
        ctx.lineTo(centerX, topY + radius);
        ctx.lineTo(centerX, centerY + radius);
        ctx.lineTo(centerX - (radius * Math.sqrt(3)) / 2, centerY + radius / 2);
        ctx.closePath();
        ctx.fill();

        // Right Vertical Face
        ctx.fillStyle = "#27272A";
        ctx.beginPath();
        ctx.moveTo(centerX, topY + radius);
        ctx.lineTo(centerX + (radius * Math.sqrt(3)) / 2, topY + radius / 2);
        ctx.lineTo(centerX + (radius * Math.sqrt(3)) / 2, centerY + radius / 2);
        ctx.lineTo(centerX, centerY + radius);
        ctx.closePath();
        ctx.fill();
      };

      for (let r = -2; r < rows; r++) {
        for (let c = -1; c < cols; c++) {
          const x = c * xSpacing + (r % 2 === 0 ? 0 : xSpacing / 2);
          const y = r * ySpacing;

          const wave = Math.sin(c * 0.4 + r * 0.4 + time) * 10 + 10;
          const dx = mouse.x - x;
          const dy = mouse.y - y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const mouseElevation = dist < 180 ? (1 - dist / 180) * 30 : 0;
          drawHexPillar(x, y, wave + mouseElevation);
        }
      }
    };

    const animationStartTimeoutId = window.setTimeout(() => {
      animationFrameId = requestAnimationFrame(render);
    }, 150);

    return () => {
      window.clearTimeout(animationStartTimeoutId);
      if (animationFrameId !== undefined) cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className={`absolute inset-0 overflow-hidden select-none pointer-events-none ${className}`}>
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

export default PillarGrid;
