import React, { useRef, useEffect } from "react";

interface SpaceWarpProps {
  starCount?: number;
  speed?: number;
  starColors?: string[];
  mouseParallax?: boolean;
  vignette?: boolean;
}

interface Star {
  x: number;
  y: number;
  z: number;
  pz: number;
  color: string;
  size: number;
}

const SpaceWarp: React.FC<SpaceWarpProps> = ({
  starCount = 600,
  speed = 4,
  starColors = ["#ffffff", "#a5b4fc", "#c084fc", "#67e8f9", "#fde68a"],
  mouseParallax = true,
  vignette = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);
  const stars = useRef<Star[]>([]);
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const dimensions = useRef({ width: 0, height: 0 });

  const getRandomColor = () =>
    starColors[Math.floor(Math.random() * starColors.length)];

  const createStar = (width: number, height: number, randomZ = true): Star => {
    const z = randomZ ? Math.random() * width : width;
    return {
      x: (Math.random() - 0.5) * width * 2,
      y: (Math.random() - 0.5) * height * 2,
      z,
      pz: z,
      color: getRandomColor(),
      size: Math.random() * 1.5 + 0.5,
    };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      const dpr = window.devicePixelRatio || 1;
      const rect = parent.getBoundingClientRect();

      dimensions.current = { width: rect.width, height: rect.height };
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars.current = Array.from({ length: starCount }, () =>
        createStar(rect.width, rect.height, true)
      );
    };

    resizeCanvas();

    const handleMouseMove = (e: MouseEvent) => {
      if (!mouseParallax) return;
      const rect = canvas.getBoundingClientRect();
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      mouse.current.targetX = (e.clientX - rect.left - centerX) * 0.15;
      mouse.current.targetY = (e.clientY - rect.top - centerY) * 0.15;
    };

    const animate = () => {
      const { width, height } = dimensions.current;
      if (width === 0 || height === 0) {
        animationRef.current = requestAnimationFrame(animate);
        return;
      }

      // Smoothly ease camera parallax toward mouse position
      mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.05;
      mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.05;

      const centerX = width / 2 - mouse.current.x;
      const centerY = height / 2 - mouse.current.y;

      // Subtle motion-blur trail effect
      ctx.fillStyle = "rgba(8, 8, 16, 0.35)";
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < stars.current.length; i++) {
        const star = stars.current[i];
        star.pz = star.z;
        star.z -= speed;

        // Reset star to the back when it passes the camera
        if (star.z <= 1) {
          stars.current[i] = createStar(width, height, false);
          continue;
        }

        // 3D perspective projection
        const sx = (star.x / star.z) * (width * 0.5) + centerX;
        const sy = (star.y / star.z) * (width * 0.5) + centerY;

        const px = (star.x / star.pz) * (width * 0.5) + centerX;
        const py = (star.y / star.pz) * (width * 0.5) + centerY;

        // Skip drawing if off-screen
        if (sx < 0 || sx > width || sy < 0 || sy > height) continue;

        // Stars grow brighter and thicker as they get closer
        const depthRatio = 1 - star.z / width;
        const radius = Math.max(0.2, depthRatio * star.size * 2);

        ctx.beginPath();
        ctx.strokeStyle = star.color;
        ctx.globalAlpha = Math.min(1, depthRatio * 1.4);
        ctx.lineWidth = radius;
        ctx.lineCap = "round";
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    let resizeTimeout: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(resizeCanvas, 100);
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      clearTimeout(resizeTimeout);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [starCount, speed, starColors, mouseParallax]);

  return (
    <div className="relative w-full h-full bg-[#080810] overflow-hidden">
      {/* Subtle ambient nebula glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background:
            "radial-gradient(circle at 25% 30%, rgba(99, 102, 241, 0.25), transparent 50%), radial-gradient(circle at 75% 70%, rgba(168, 85, 247, 0.2), transparent 50%)",
        }}
      />
      <canvas ref={canvasRef} className="block w-full h-full" />
      {vignette && (
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle,_rgba(8,8,16,0)_55%,_rgba(8,8,16,0.95)_100%)]" />
      )}
    </div>
  );
};

export default SpaceWarp;
