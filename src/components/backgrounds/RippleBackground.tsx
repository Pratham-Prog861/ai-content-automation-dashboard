"use client";

import { useEffect, useRef } from "react";

export function RippleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const ripples: Array<{
      x: number;
      y: number;
      radius: number;
      maxRadius: number;
    }> = [];

    const createRipple = (x: number, y: number) => {
      ripples.push({ x, y, radius: 0, maxRadius: 100 });
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ripples.forEach((ripple, index) => {
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(139, 92, 246, ${
          1 - ripple.radius / ripple.maxRadius
        })`;
        ctx.lineWidth = 2;
        ctx.stroke();

        ripple.radius += 2;

        if (ripple.radius > ripple.maxRadius) {
          ripples.splice(index, 1);
        }
      });

      requestAnimationFrame(animate);
    };

    const interval = setInterval(() => {
      createRipple(Math.random() * canvas.width, Math.random() * canvas.height);
    }, 1000);

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none opacity-30"
      style={{ zIndex: 0 }}
    />
  );
}
