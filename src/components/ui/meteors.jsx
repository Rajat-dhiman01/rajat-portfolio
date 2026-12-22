import { useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Meteors({
  className,
  count = 20,
  angle = 215,
  color = "rgba(255,255,255,0.6)",
  tailColor = "rgba(255,255,255,0.4)",
}) {
  const ref = useRef(null);
  const visible = useInView(ref);
  const reduced = useReducedMotion();

  return (
    <div ref={ref} aria-hidden="true" className={cn("absolute inset-0 overflow-hidden z-0 pointer-events-none", className)}>
      <style>{`
        @keyframes meteor-fall {
          0% { transform: rotate(${angle}deg) translateX(0); opacity: 1; }
          70% { opacity: 1; }
          100% { transform: rotate(${angle}deg) translateX(-100vmax); opacity: 0; }
        }
      `}</style>

      {visible && !reduced && Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="absolute h-0.5 w-0.5 rounded-full"
          style={{
            top: "-40px",
            left: `${i * 100 / count}%`,
            backgroundColor: color,
            boxShadow: "0 0 0 1px rgba(255,255,255,0.08)",
            animation: `meteor-fall ${3 + (i * 3.71) % 7}s linear infinite`,
            animationDelay: `${-((i * 2.37) % 6)}s`,
          }}
        >
          <span
            className="absolute top-1/2 -translate-y-1/2"
            style={{
              left: "100%",
              width: "50px",
              height: "1px",
              background: `linear-gradient(to right, ${tailColor}, transparent)`,
            }}
          />
        </span>
      ))}
    </div>
  );
}

export default Meteors;