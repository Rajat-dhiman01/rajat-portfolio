import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";

export function Stars({ count = 80 }) {
  const canvasRef = useRef(null);
  const visible = useInView(canvasRef, { margin: "80px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const stars = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      radius: Math.random() * 0.75 + 0.5,
      brightness: Math.random() * 0.5 + 0.5,
      speed: Math.random() * 0.5 + 0.2,
      phase: Math.random() * Math.PI * 2,
    }));

    let width, height, timer;
    function draw() {
      const time = performance.now() / 1000;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "white";
      for (const star of stars) {
        const pulse = reduced ? 1 : 0.65 + 0.35 * Math.sin(time * star.speed + star.phase);
        ctx.globalAlpha = star.brightness * pulse;
        ctx.beginPath();
        ctx.arc(star.x * width, star.y * height, star.radius, 0, 2 * Math.PI);
        ctx.fill();
      }
    }

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const scale = Math.min(devicePixelRatio, 1.5);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      draw();
    }

    function updatePlayback() {
      clearInterval(timer);
      // The stars only change brightness over several seconds.
      if (!reduced && !document.hidden) timer = setInterval(draw, 100);
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    document.addEventListener("visibilitychange", updatePlayback);
    updatePlayback();
    return () => {
      observer.disconnect();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", updatePlayback);
      canvas.width = canvas.height = 0;
    };
  }, [count, visible, reduced]);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" />;
}
