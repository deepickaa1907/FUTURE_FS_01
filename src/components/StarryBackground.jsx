import { useEffect, useRef } from 'react';

function drawButterfly(ctx, size, flap, strokeColor, lineWidth) {
  // Smooth wing open/close (never collapses into a thin line)
  const wingSpread = 0.45 + 0.55 * Math.abs(Math.sin(flap));

  ctx.save();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Center body
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.34);
  ctx.lineTo(0, size * 0.34);
  ctx.stroke();

  // Antennae
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.32);
  ctx.quadraticCurveTo(-size * 0.16, -size * 0.58, -size * 0.24, -size * 0.62);
  ctx.moveTo(0, -size * 0.32);
  ctx.quadraticCurveTo(size * 0.16, -size * 0.58, size * 0.24, -size * 0.62);
  ctx.stroke();

  // Draw left (-1) and right (+1) wings
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(side * wingSpread, 1);

    // Upper forewing
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.08);
    ctx.bezierCurveTo(
      size * 0.28,
      -size * 0.62,
      size * 0.92,
      -size * 0.58,
      size * 0.82,
      -size * 0.06
    );
    ctx.bezierCurveTo(
      size * 0.74,
      size * 0.14,
      size * 0.32,
      size * 0.12,
      0,
      size * 0.02
    );
    ctx.stroke();

    // Lower hindwing
    ctx.beginPath();
    ctx.moveTo(0, size * 0.02);
    ctx.bezierCurveTo(
      size * 0.56,
      size * 0.04,
      size * 0.68,
      size * 0.54,
      size * 0.24,
      size * 0.58
    );
    ctx.bezierCurveTo(
      size * 0.04,
      size * 0.6,
      -size * 0.02,
      size * 0.34,
      0,
      size * 0.18
    );
    ctx.stroke();

    // Subtle inner wing vein detail
    ctx.beginPath();
    ctx.moveTo(size * 0.06, -size * 0.04);
    ctx.quadraticCurveTo(size * 0.42, -size * 0.26, size * 0.58, -size * 0.16);
    ctx.stroke();

    ctx.restore();
  }

  ctx.restore();
}

export default function StarryBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const width = () => window.innerWidth;
    const height = () => window.innerHeight;

    const count = Math.min(20, Math.max(10, Math.floor((width() * height()) / 65000)));
    const butterflies = Array.from({ length: count }, () => ({
      x: Math.random() * width(),
      y: Math.random() * height(),
      size: 26 + Math.random() * 20,
      vx: (Math.random() - 0.5) * 0.55,
      vy: -0.2 - Math.random() * 0.35,
      flap: Math.random() * Math.PI * 2,
      flapSpeed: 0.07 + Math.random() * 0.05,
      driftPhase: Math.random() * Math.PI * 2,
      alpha: 0.72 + Math.random() * 0.25,
      lineWidth: 1.7 + Math.random() * 0.4,
    }));

    const render = () => {
      const w = width();
      const h = height();

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#e2b8bf';
      ctx.fillRect(0, 0, w, h);

      for (const b of butterflies) {
        b.flap += b.flapSpeed;
        b.driftPhase += 0.015;

        b.x += b.vx + Math.sin(b.driftPhase) * 0.25;
        b.y += b.vy;

        const pad = 70;
        if (b.x > w + pad) b.x = -pad;
        if (b.x < -pad) b.x = w + pad;
        if (b.y < -pad) b.y = h + pad;
        if (b.y > h + pad) b.y = -pad;

        const tilt = Math.sin(b.driftPhase) * 0.18;

        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(tilt);
        ctx.globalAlpha = b.alpha;
        ctx.shadowColor = 'rgba(103, 7, 31, 0.22)';
        ctx.shadowBlur = 2;

        drawButterfly(ctx, b.size, b.flap, '#dd8390', b.lineWidth);
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
    />
  );
}