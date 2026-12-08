import { useEffect, useRef } from "react";

export type RainIntensity = "heavy" | "light" | "off";

interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
  wind: number;
  alpha: number;
  width: number;
  layer: "fg" | "bg";
}

interface Splash {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
}

interface GlassDrop {
  x: number;
  y: number;
  r: number;
  speed: number;
  alpha: number;
}

export function RainCanvas({ intensity = "heavy" }: { intensity?: RainIntensity }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (intensity === "off" || reducedMotion) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let animId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const fgCount = intensity === "heavy" ? 150 : 65;
    const bgCount = intensity === "heavy" ? 190 : 85;
    const glassCount = intensity === "heavy" ? 26 : 12;

    const drops: RainDrop[] = [];
    const splashes: Splash[] = [];
    const glassDrops: GlassDrop[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const initParticles = () => {
      drops.length = 0;
      glassDrops.length = 0;
      splashes.length = 0;

      for (let i = 0; i < bgCount; i++) {
        drops.push({
          x: Math.random() * (width + 200) - 100,
          y: Math.random() * height,
          len: 12 + Math.random() * 14,
          speed: 7 + Math.random() * 5,
          wind: -1.4 - Math.random() * 0.8,
          alpha: 0.1 + Math.random() * 0.14,
          width: 0.8,
          layer: "bg",
        });
      }

      for (let i = 0; i < fgCount; i++) {
        drops.push({
          x: Math.random() * (width + 200) - 100,
          y: Math.random() * height,
          len: 20 + Math.random() * 24,
          speed: 14 + Math.random() * 9,
          wind: -2.4 - Math.random() * 1.2,
          alpha: 0.24 + Math.random() * 0.28,
          width: 1.15 + Math.random() * 0.5,
          layer: "fg",
        });
      }

      for (let i = 0; i < glassCount; i++) {
        glassDrops.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 1.2 + Math.random() * 1.8,
          speed: 0.25 + Math.random() * 0.55,
          alpha: 0.22 + Math.random() * 0.28,
        });
      }
    };

    resize();
    initParticles();

    const ro = new ResizeObserver(() => {
      resize();
      initParticles();
    });
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    let time = 0;
    const render = () => {
      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric lightning mist pulse every ~11s
      const cycle = time % 11.5;
      if (cycle > 10.9 && cycle < 11.25) {
        const flashAlpha = Math.sin(((cycle - 10.9) / 0.35) * Math.PI) * 0.07;
        ctx.fillStyle = `rgba(255, 255, 255, ${flashAlpha.toFixed(3)})`;
        ctx.fillRect(0, 0, width, height);
      }

      // Draw diagonal rain streaks
      ctx.lineCap = "round";
      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        d.x += d.wind;
        d.y += d.speed;

        if (d.y > height + 30 || d.x < -120) {
          if (d.layer === "fg" && d.y > height - 20 && Math.random() < 0.35) {
            splashes.push({
              x: d.x,
              y: height - 10 - Math.random() * 55,
              r: 1,
              maxR: 5 + Math.random() * 6,
              alpha: 0.42,
            });
          }
          d.x = Math.random() * (width + 240) - 60;
          d.y = -20 - Math.random() * 60;
        }

        ctx.beginPath();
        ctx.strokeStyle =
          d.layer === "fg"
            ? `rgba(235, 240, 250, ${d.alpha})`
            : `rgba(195, 202, 215, ${d.alpha})`;
        ctx.lineWidth = d.width;
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - d.wind * 1.4, d.y - d.len);
        ctx.stroke();
      }

      // Draw sliding window-glass raindrops
      for (let i = 0; i < glassDrops.length; i++) {
        const g = glassDrops[i];
        g.y += g.speed + Math.sin(time * 2 + i) * 0.15;
        g.x += Math.sin(time * 3 + g.y * 0.03) * 0.12;
        if (g.y > height + 10) {
          g.y = -10;
          g.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 255, 255, ${g.alpha})`;
        ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw floor splash rings
      for (let i = splashes.length - 1; i >= 0; i--) {
        const s = splashes[i];
        s.r += 0.42;
        s.alpha -= 0.025;
        if (s.alpha <= 0 || s.r >= s.maxR) {
          splashes.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.strokeStyle = `rgba(230, 235, 245, ${s.alpha})`;
        ctx.lineWidth = 0.9;
        ctx.ellipse(s.x, s.y, s.r * 1.7, s.r * 0.55, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (isVisible && !document.hidden) {
        animId = requestAnimationFrame(render);
      } else {
        animId = 0;
      }
    };

    const syncLoop = () => {
      const shouldRun = isVisible && !document.hidden;
      if (shouldRun && animId === 0) {
        animId = requestAnimationFrame(render);
      } else if (!shouldRun && animId !== 0) {
        cancelAnimationFrame(animId);
        animId = 0;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        syncLoop();
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);
    document.addEventListener("visibilitychange", syncLoop);

    syncLoop();
    return () => {
      if (animId !== 0) cancelAnimationFrame(animId);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", syncLoop);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-10"
    />
  );
}
