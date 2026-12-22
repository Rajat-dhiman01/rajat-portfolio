import { motion as Motion, useReducedMotion } from "framer-motion";
import { Meteors } from "./ui/meteors";
import { Stars } from "./ui/stars";

export default function Hero() {
  const shouldReduce = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: shouldReduce ? 0 : 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: shouldReduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1], delay: shouldReduce ? 0 : delay },
  });

  return (
    <section
      id="hero"
      className="relative min-h-svh py-28 flex flex-col items-center justify-center text-center px-5 overflow-hidden"
      aria-label="Hero section"
    >
      <div className="absolute inset-0 z-0">
        <Stars count={80} />
        <Meteors count={22} />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-1"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 0%, transparent 50%, rgba(6,6,8,0.85) 100%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center max-w-4xl mx-auto w-full">

        <Motion.h1
          className="leading-none tracking-tight mb-6"
          style={{ fontFamily: "'Playfair Display', serif", fontWeight: 900 }}
          {...fadeUp(0)}
        >
          <span
            className="block text-white"
            style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)" }}
          >
            Rajat
          </span>
          <span
            className="block italic"
            style={{
              fontSize: "clamp(3.5rem, 9vw, 8rem)",
              color: "var(--muted)",
            }}
          >
            Dhiman
          </span>
        </Motion.h1>

        <Motion.div {...fadeUp(0.08)} className="mb-10 min-h-8 max-w-xl text-balance flex items-center justify-center">
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "clamp(0.75rem, 1.5vw, 0.95rem)",
              color: "var(--muted)",
              letterSpacing: "0.05em",
            }}
          >
            Electronics and communication engineer, and a programmer.
          </span>
        </Motion.div>

        <Motion.div
          {...fadeUp(0.16)}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="transition-opacity duration-200 hover:opacity-85"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.7rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              fontWeight: 500,
              padding: "12px clamp(14px, 4vw, 28px)",
              borderRadius: "8px",
              background: "#ffffff",
              color: "#060608",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            View Projects
          </a>

          <a
            href="#contact"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.7rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              padding: "12px clamp(14px, 4vw, 28px)",
              borderRadius: "8px",
              border: "1px solid var(--border2)",
              color: "#ffffff",
              textDecoration: "none",
              display: "inline-block",
              transition: "border-color 0.2s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#ffffff"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border2)"; }}
          >
            Get in touch
          </a>
        </Motion.div>

      </div>

      <Motion.div
        {...fadeUp(0.8)}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <div
          style={{
            width: "1px",
            height: "32px",
            background: "linear-gradient(to bottom, transparent, var(--muted))",
            animation: "scroll-pulse 2s infinite",
          }}
        />
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.55rem",
            letterSpacing: "0.15em",
            color: "var(--muted)",
            textTransform: "uppercase",
          }}
        >
          Scroll
        </span>
      </Motion.div>

    </section>
  );
}