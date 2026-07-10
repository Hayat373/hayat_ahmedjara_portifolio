'use client';

import React, { useEffect, useRef } from 'react';

export default function CVProjectsHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef?.current;
    if (!canvas) return;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas?.offsetWidth;
      canvas.height = canvas?.offsetHeight;
    };
    resize();

    let t = 0;
    const animate = () => {
      ctx?.clearRect(0, 0, canvas?.width, canvas?.height);
      t += 0.005;

      // Draw scan lines
      for (let y = 0; y < canvas?.height; y += 4) {
        const alpha = 0.015 + 0.01 * Math.sin(y * 0.05 + t);
        ctx.strokeStyle = `rgba(0, 229, 255, ${alpha})`;
        ctx.lineWidth = 0.5;
        ctx?.beginPath();
        ctx?.moveTo(0, y);
        ctx?.lineTo(canvas?.width, y);
        ctx?.stroke();
      }

      // Draw detection boxes (animated)
      const boxes = [
        { x: 0.15, y: 0.2, w: 0.2, h: 0.5, label: 'PERSON', conf: 0.97 },
        { x: 0.55, y: 0.3, w: 0.15, h: 0.35, label: 'OBJECT', conf: 0.89 },
        { x: 0.75, y: 0.15, w: 0.12, h: 0.3, label: 'TARGET', conf: 0.92 },
      ];

      boxes?.forEach((box, i) => {
        const pulse = 0.5 + 0.5 * Math.sin(t * 2 + i * 1.5);
        const alpha = 0.3 + 0.3 * pulse;
        const x = box?.x * canvas?.width;
        let y = box?.y * canvas?.height;
        const w = box?.w * canvas?.width;
        const h = box?.h * canvas?.height;
        const cornerLen = 16;

        ctx.strokeStyle = `rgba(0, 229, 255, ${alpha})`;
        ctx.lineWidth = 1.5;

        // Corner brackets
        ctx?.beginPath();
        ctx?.moveTo(x + cornerLen, y);
        ctx?.lineTo(x, y);
        ctx?.lineTo(x, y + cornerLen);
        ctx?.stroke();

        ctx?.beginPath();
        ctx?.moveTo(x + w - cornerLen, y);
        ctx?.lineTo(x + w, y);
        ctx?.lineTo(x + w, y + cornerLen);
        ctx?.stroke();

        ctx?.beginPath();
        ctx?.moveTo(x, y + h - cornerLen);
        ctx?.lineTo(x, y + h);
        ctx?.lineTo(x + cornerLen, y + h);
        ctx?.stroke();

        ctx?.beginPath();
        ctx?.moveTo(x + w - cornerLen, y + h);
        ctx?.lineTo(x + w, y + h);
        ctx?.lineTo(x + w, y + h - cornerLen);
        ctx?.stroke();

        // Label
        ctx.fillStyle = `rgba(0, 229, 255, ${alpha})`;
        ctx.font = '10px monospace';
        ctx?.fillText(`${box?.label} ${(box?.conf * 100)?.toFixed(0)}%`, x + 4, y - 4);
      });

      // Depth gradient overlay
      const grad = ctx?.createLinearGradient(0, 0, canvas?.width, 0);
      grad?.addColorStop(0, 'rgba(123, 97, 255, 0.02)');
      grad?.addColorStop(0.5, 'rgba(0, 229, 255, 0.01)');
      grad?.addColorStop(1, 'rgba(123, 97, 255, 0.02)');
      ctx.fillStyle = grad;
      ctx?.fillRect(0, 0, canvas?.width, canvas?.height);

      animRef.current = requestAnimationFrame(animate);
    };

    animate();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animRef?.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      className="relative overflow-hidden"
      style={{ paddingTop: '80px', minHeight: '50vh' }}
    >
      {/* Canvas overlay */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ zIndex: 0 }}
        aria-hidden="true"
      />

      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(0, 229, 255, 0.06) 0%, transparent 60%)',
          zIndex: 1,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-20">
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-8"
          style={{
            background: 'rgba(0, 229, 255, 0.06)',
            border: '1px solid rgba(0, 229, 255, 0.2)',
            color: 'var(--primary)',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full animate-pulse-glow" style={{ background: 'var(--primary)' }} />
          Computer Vision Systems
        </div>

        <h1 className="font-display text-hero-md font-semibold tracking-tight mb-6" style={{ color: 'var(--foreground)' }}>
          Vision Systems
          <br />
          <span className="glow-text-cyan" style={{ color: 'var(--primary)' }}>
            That See Everything
          </span>
        </h1>

        <p className="text-lg leading-relaxed" style={{ color: 'var(--muted-foreground)', maxWidth: '560px' }}>
          Real-time detection, depth estimation, multi-camera tracking, and pose analysis —
          built with YOLO11 and cutting-edge vision transformers.
        </p>
      </div>
    </section>
  );
}