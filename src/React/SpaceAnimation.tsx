import { useRef, useEffect } from "react";

type Props = {
  starCount?: number;
  speed?: number;
  colors?: string[];
  shootingStars?: boolean;
  centerVignette?: boolean;
  outerVignette?: boolean;
};

type Star = { x: number; y: number; z: number; color: string; phase: number };
type Shot = { x: number; y: number; vx: number; vy: number; life: number };

const SpaceAnimation = ({
  starCount = 250,
  speed = 0.4,
  colors = ["#ffffff", "#A476FF", "#9ecbff"],
  shootingStars = true,
  centerVignette = false,
  outerVignette = false,
}: Props) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    let stars: Star[] = [];
    let shots: Shot[] = [];
    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    const init = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = window.devicePixelRatio || 1;
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars = Array.from({ length: starCount }, () => ({
        x: rand(0, width),
        y: rand(0, height),
        z: rand(0.2, 1), // depth: small/slow/dim -> big/fast/bright
        color: colors[Math.floor(Math.random() * colors.length)],
        phase: rand(0, Math.PI * 2),
      }));
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      // twinkling, drifting stars
      for (const s of stars) {
        s.x -= speed * s.z;
        if (s.x < 0) {
          s.x = width;
          s.y = rand(0, height);
        }
        const twinkle = 0.6 + 0.4 * Math.sin(t * 0.002 + s.phase);
        ctx.globalAlpha = twinkle * s.z;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.z * 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // shooting stars
      if (shootingStars && Math.random() < 0.006) {
        shots.push({
          x: rand(width * 0.3, width),
          y: rand(0, height * 0.5),
          vx: -rand(6, 10),
          vy: rand(3, 5),
          life: 1,
        });
      }
      shots = shots.filter((s) => s.life > 0);
      for (const s of shots) {
        const tx = s.x - s.vx * 8;
        const ty = s.y - s.vy * 8;
        const grad = ctx.createLinearGradient(s.x, s.y, tx, ty);
        grad.addColorStop(0, `rgba(255,255,255,${s.life})`);
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.015;
      }

      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };

    init();
    raf = requestAnimationFrame(draw);

    let timeout: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(timeout);
      timeout = setTimeout(init, 100);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timeout);
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [starCount, speed, shootingStars]);

  return (
    <div className="relative w-full h-full bg-[#101010] overflow-hidden">
      {/* soft nebula glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_70%_30%,_rgba(164,118,255,0.18)_0%,_rgba(16,16,16,0)_60%)]" />
      <canvas ref={canvasRef} className="block w-full h-full" />
      {outerVignette && (
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle,_rgba(16,16,16,0)_60%,_rgba(16,16,16,1)_100%)]" />
      )}
      {centerVignette && (
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle,_rgba(0,0,0,0.8)_0%,_rgba(0,0,0,0)_60%)]" />
      )}
    </div>
  );
};

export default SpaceAnimation;
