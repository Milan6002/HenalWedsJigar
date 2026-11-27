import { useEffect, useRef } from 'react';

/**
 * High-performance ambient falling rose petals and golden sparkles
 * Adds the magical atmosphere shown in the reference video.
 */
export default function FloatingPetals() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Rose petals and golden sparkle particles
    const TOTAL_PETALS = Math.min(24, Math.floor(width / 50));
    const TOTAL_SPARKLES = Math.min(30, Math.floor(width / 40));

    const petals = Array.from({ length: TOTAL_PETALS }, () => ({
      x: Math.random() * width,
      y: Math.random() * height - height,
      size: Math.random() * 10 + 12,
      speedY: Math.random() * 0.8 + 0.6,
      speedX: Math.random() * 0.6 - 0.3,
      angle: Math.random() * 360,
      spinSpeed: (Math.random() - 0.5) * 1.5,
      opacity: Math.random() * 0.4 + 0.4,
      color: Math.random() > 0.3 ? '#E8A598' : '#F4C2BA', // Soft rose tones
    }));

    const sparkles = Array.from({ length: TOTAL_SPARKLES }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.5 + 1,
      speedY: Math.random() * 0.3 + 0.2,
      opacity: Math.random() * 0.6 + 0.2,
      pulse: Math.random() * Math.PI,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw Golden Sparkles
      for (const s of sparkles) {
        s.y -= s.speedY;
        s.pulse += 0.03;
        if (s.y < 0) s.y = height;

        const currentOpacity = s.opacity * (0.6 + 0.4 * Math.sin(s.pulse));
        ctx.fillStyle = `rgba(212, 185, 136, ${currentOpacity})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Draw Falling Rose Petals
      for (const p of petals) {
        p.y += p.speedY;
        p.x += Math.sin(p.angle * 0.02) * 0.8 + p.speedX;
        p.angle += p.spinSpeed;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.angle * Math.PI) / 180);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;

        // Draw organic petal shape
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-p.size / 2, -p.size / 2, -p.size / 2, p.size / 2, 0, p.size);
        ctx.bezierCurveTo(p.size / 2, p.size / 2, p.size / 2, -p.size / 2, 0, 0);
        ctx.fill();

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 40,
      }}
      aria-hidden="true"
    />
  );
}
