import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  hue: number;
  rot: number;
  rotSpeed: number;
  type: 'ember' | 'petal' | 'dust';
}

export const ParticleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize, { passive: true });

    // Create particles: warm embers, golden dust, and gentle rose/marigold petals (scaled for mobile battery)
    const particles: Particle[] = [];
    const maxParticles = window.innerWidth < 640 ? 16 : 36;
    const count = Math.min(maxParticles, Math.max(10, Math.floor(window.innerWidth / 38)));

    for (let i = 0; i < count; i++) {
      const isPetal = Math.random() < 0.25;
      const isDust = Math.random() < 0.35;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: isPetal ? Math.random() * 6 + 5 : isDust ? Math.random() * 2 + 1 : Math.random() * 3 + 2,
        speedX: (Math.random() - 0.45) * 0.8,
        speedY: isPetal ? Math.random() * 0.8 + 0.4 : -Math.random() * 0.6 - 0.2,
        opacity: Math.random() * 0.6 + 0.2,
        hue: isPetal ? 350 + Math.random() * 30 : 38 + Math.random() * 18,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.02,
        type: isPetal ? 'petal' : isDust ? 'dust' : 'ember'
      });
    }

    let animId: number;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.speedX;
        p.y += p.speedY;
        p.rot += p.rotSpeed;

        // Wrap around bounds
        if (p.x < -20) p.x = width + 10;
        if (p.x > width + 20) p.x = -10;
        if (p.y < -20) p.y = height + 10;
        if (p.y > height + 20) p.y = -10;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);

        if (p.type === 'petal') {
          // Draw delicate traditional rose/marigold petal
          ctx.beginPath();
          ctx.fillStyle = `hsla(${p.hue}, 85%, 65%, ${p.opacity * 0.75})`;
          ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.type === 'ember') {
          // Floating sacred fire ember / glowing golden spark
          ctx.beginPath();
          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 1.8);
          grad.addColorStop(0, `hsla(${p.hue}, 100%, 75%, ${p.opacity})`);
          grad.addColorStop(1, `hsla(${p.hue}, 100%, 50%, 0)`);
          ctx.fillStyle = grad;
          ctx.arc(0, 0, p.size * 1.8, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Golden stardust / temple mist speck
          ctx.beginPath();
          ctx.fillStyle = `hsla(45, 90%, 80%, ${p.opacity * 0.5})`;
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full -z-10 pointer-events-none"
      aria-hidden="true"
    />
  );
};
