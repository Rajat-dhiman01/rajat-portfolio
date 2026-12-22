import { useRef } from "react";
import { motion as Motion, useInView } from "framer-motion";
import { Meteors } from "@/components/ui/meteors";
import { Stars } from "@/components/ui/stars";
import { useCardGlow } from "@/lib/useCardGlow";

// ─── EDITABLE CONFIG ──────────────────────────────────────────────────────────

const BUILDS = [
  {
    id: 1,
    label: "01",
    title: "What counts as noise?",
    description:
      "In a PET scan, smoothing can blur an edge as easily as it removes noise. The final-year project compares three cases side by side, with Gaussian noise, Poisson noise and a mix of both.",
  },
  {
    id: 2,
    label: "02",
    title: "Finding an exact match",
    description:
      "A search for a name or an acronym needs the exact letters. A question in your own words needs a match in meaning. NotesMind runs both searches and ranks the passages together.",
  },
  {
    id: 3,
    label: "03",
    title: "When a route is familiar",
    description:
      "Yatri Baba checks a list of known routes first. If a trip matches, it can give a fare without waiting for a language model. Only unfamiliar routes go to the model for an estimate.",
  },
];

// ─────────────────────────────────────────────────────────────────────────────

function BuildCard({ item, index, inView }) {
  const wrapRef = useRef(null);
  const { glowRef, onMouseMove, onMouseLeave } = useCardGlow(wrapRef);

  return (
    <Motion.div
      ref={wrapRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.58,
        delay: 0.1 + index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ position: "relative", borderRadius: "16px" }}
    >
      {/* Border-trace glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{
          "--ga": "0deg",
          "--go": "0",
          position: "absolute",
          inset: "0",
          borderRadius: "16px",
          padding: "1px",
          backgroundImage: "conic-gradient(from var(--ga), transparent 0deg, rgba(255,255,255,0.0) 0deg, rgba(255,255,255,0.5) 30deg, rgba(255,255,255,0.15) 65deg, transparent 120deg, transparent 360deg)",
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "destination-out",
          maskComposite: "exclude",
          opacity: "var(--go)",
          transition: "opacity 0.3s ease",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "var(--bg3)",
          border: "1px solid var(--border)",
          borderRadius: "16px",
          padding: "clamp(1.5rem, 3vw, 2rem)",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          transition: "border-color 0.2s",
          position: "relative",
          zIndex: 1,
        }}
        onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--border2)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; }}
      >
      <span style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "0.55rem",
        letterSpacing: "0.15em",
        color: "var(--muted)",
        textTransform: "uppercase",
      }}>
        {item.label}
      </span>

      <h3 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: "clamp(1.1rem, 2vw, 1.3rem)",
        fontWeight: 700,
        letterSpacing: "-0.02em",
        lineHeight: 1.2,
        color: "#fff",
      }}>
        {item.title}
      </h3>

      <div style={{ height: "1px", background: "var(--border)" }} />

      <p style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: "0.9rem",
        color: "#b0b0be",
        lineHeight: 1.8,
        flex: 1,
      }}>
        {item.description}
      </p>
      </div>
    </Motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────

export default function WhatIBuild() {
  const headerRef = useRef(null);
  const gridRef   = useRef(null);
  const headerIn  = useInView(headerRef, { once: true, margin: "-80px" });
  const gridIn    = useInView(gridRef,   { once: true, margin: "-60px" });

  return (
    <section
      id="whatibuild"
      aria-labelledby="build-heading"
      style={{
        padding: "clamp(5rem, 10vw, 8rem) clamp(1.5rem, 5vw, 4rem)",
        background: "var(--bg)",
        position: "relative",
        zIndex: 1,
        overflow: "hidden",
      }}
    >
      {/* Meteors background */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Stars count={80} />
        <Meteors count={14} />
      </div>

      {/* Header */}
      <div ref={headerRef} style={{ position: "relative", zIndex: 1 }}>
        <Motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={headerIn ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.58rem",
            letterSpacing: "0.2em",
            color: "var(--muted)",
            textTransform: "uppercase",
            marginBottom: "0.875rem",
          }}
        >
    
        </Motion.p>

        <Motion.h2
          id="build-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={headerIn ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.58, delay: 0.07, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 5.5vw, 3.75rem)",
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-0.025em",
            marginBottom: "clamp(2.5rem, 5vw, 4rem)",
            color: "#fff",
          }}
        >
          A closer
          <br />
          <em style={{ color: "var(--muted)", fontStyle: "italic" }}>
            look.
          </em>
        </Motion.h2>
      </div>

      {/* Cards grid */}
      <div
        ref={gridRef}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
          gap: "clamp(1rem, 2vw, 1.375rem)",
          position: "relative",
          zIndex: 1,
        }}
      >
        {BUILDS.map((item, i) => (
          <BuildCard key={item.id} item={item} index={i} inView={gridIn} />
        ))}
      </div>
    </section>
  );
}