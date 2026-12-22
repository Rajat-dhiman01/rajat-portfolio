import { useState, useRef } from "react";
import { motion as Motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";
import { projects } from "@/data/projects";
import { Stars } from "@/components/ui/stars";
import { useCardGlow } from "@/lib/useCardGlow";

// ─── Custom border-trace glow (replaces GlowingEffect) ───────────────────────
// Extracted to src/lib/useCardGlow.js

// ─── Logos ────────────────────────────────────────────────────────────────────

function NotesMindLogo() {
  return (
    <img src="/assets/logos/notesmind.svg" alt="" width="26" height="26" />
  );
}

function YatriBabaLogo() {
  return (
    <img
      src="/assets/logos/yatribaba-logo.png"
      alt=""
      loading="lazy"
      aria-hidden="true"
      style={{ width: 26, height: 26, objectFit: "contain", display: "block" }}
    />
  );
}
function AbhinavPortfolioLogo() {
  return (
    <img
      src="https://res.cloudinary.com/dhysr3yfi/image/upload/w_64,h_64,c_fill,g_face,f_auto,q_auto/v1781465004/abhinachero_dbjj59.png"
      alt=""
      loading="lazy"
      aria-hidden="true"
      style={{ width: 26, height: 26, objectFit: "cover", borderRadius: "50%", display: "block" }}
    />
  );
}

function ProjectLogo({ id }) {
  if (id === 1) return <NotesMindLogo />;
  if (id === 2) return <YatriBabaLogo />;
  if (id === 3) return <AbhinavPortfolioLogo />;
  return null;
}

// ─── Filter tabs ──────────────────────────────────────────────────────────────

const FILTERS = ["All", "ECE", "Full-Stack", "AI / RAG"];

function FilterTabs({ active, onChange }) {
  const shouldReduce = useReducedMotion();
  return (
    <div role="group" aria-label="Filter projects by category" style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
      {FILTERS.map((f) => {
        const on = active === f;
        return (
          <button
            key={f}
            aria-pressed={on}
            onClick={() => onChange(f)}
            style={{
              position: "relative",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.68rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "9px clamp(8px, 2vw, 16px)",
              borderRadius: "6px",
              border: `1px solid ${on ? "rgba(255,255,255,0.42)" : "var(--border2)"}`,
              background: on ? "rgba(255,255,255,0.04)" : "transparent",
              color: on ? "#fff" : "var(--muted)",
              cursor: "pointer",
              transition: "border-color 0.18s, color 0.18s, background 0.18s",
              outline: "none",
            }}
            onFocus={(e) => { e.currentTarget.style.boxShadow = "0 0 0 2px rgba(255,255,255,0.14)"; }}
            onBlur={(e) => { e.currentTarget.style.boxShadow = "none"; }}
          >
            {on && !shouldReduce && (
              <Motion.span
                layoutId="filter-pill"
                style={{ position: "absolute", inset: 0, borderRadius: "5px", background: "rgba(255,255,255,0.025)", zIndex: 0 }}
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span style={{ position: "relative", zIndex: 1 }}>{f}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── Project card ─────────────────────────────────────────────────────────────

function ProjectCard({ project, index }) {
  const wrapRef = useRef(null);
  const isInView = useInView(wrapRef, { once: true, margin: "-60px" });
  const { glowRef, onMouseMove, onMouseLeave } = useCardGlow(wrapRef);

  return (
    <Motion.div
      ref={wrapRef}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.32, delay: index * 0.035, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ position: "relative", borderRadius: "16px" }}
    >
      {/* ── Border-trace glow ── */}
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
          // Arc: bright center (~60deg wide), fades to nothing.
          // Conic starts at --ga so the bright spot follows the cursor angle.
          backgroundImage: "conic-gradient(from var(--ga), transparent 0deg, rgba(255,255,255,0.0) 0deg, rgba(255,255,255,0.5) 30deg, rgba(255,255,255,0.15) 65deg, transparent 120deg, transparent 360deg)",
          // Punch out the interior - only the 1px ring remains painted
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "destination-out",
          maskComposite: "exclude",
          opacity: "var(--go)",
          transition: "opacity 0.3s ease",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />

      <CardContainer containerClassName="h-full w-full" className="h-full w-full">
        <CardBody style={{ width: "100%", height: "100%", minHeight: "300px" }}>

          {/* Card shell */}
          <div
            style={{
              width: "100%",
              background: "var(--bg3)",
              border: "1px solid var(--border)",
              borderRadius: "16px",
              padding: "clamp(1.375rem, 3vw, 1.875rem)",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              position: "relative",
              zIndex: 1,
            }}
          >

            {/* Top: logo + links */}
            <CardItem translateZ={36} style={{ width: "100%" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>

                {project.category === "ECE" ? (
                  <span className="font-mono text-xs text-white/70 flex h-[42px] items-center">ECE</span>
                ) : <div
                  aria-hidden="true"
                  style={{
                    width: 42, height: 42,
                    background: "var(--bg)",
                    border: "1px solid var(--border2)",
                    borderRadius: "10px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, overflow: "hidden",
                  }}
                >
                  <ProjectLogo id={project.id} />
                </div>}

                <div style={{ display: "flex", gap: "0.375rem" }}>
                  {[
                    { href: project.liveUrl, label: `Open ${project.name}`, icon: <ArrowUpRight size={13} strokeWidth={1.75} /> },
                    { href: project.githubUrl, label: `${project.name} on GitHub`, icon: <SiGithub size={12} /> },
                  ].filter(link => link.href).map(({ href, label, icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      style={{
                        width: 36, height: 36,
                        border: "1px solid var(--border2)",
                        borderRadius: "6px",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: "var(--muted)",
                        textDecoration: "none",
                        transition: "color 0.18s, border-color 0.18s",
                        flexShrink: 0,
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.32)"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = "var(--muted)"; e.currentTarget.style.borderColor = "var(--border2)"; }}
                    >
                      {icon}
                    </a>
                  ))}
                </div>

              </div>
            </CardItem>

            {/* Name */}
            <CardItem translateZ={26} style={{ width: "100%" }}>
              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1.2rem, 2.4vw, 1.35rem)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
                marginBottom: "0.3rem",
                color: "#fff",
              }}>
                {project.name}
              </h3>
            </CardItem>

            {/* Tagline */}
            <CardItem translateZ={16} style={{ width: "100%" }}>
              <p style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.66rem",
                letterSpacing: "0.1em",
                color: "#a1a1aa",
                fontWeight: 500,
                textTransform: "uppercase",
                marginBottom: "0.875rem",
              }}>
                {project.tagline}
              </p>
            </CardItem>

            {/* Description */}
            <CardItem translateZ={11} style={{ width: "100%", flex: 1 }}>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.9rem",
                color: "#e2e8f0",
                lineHeight: 1.75,
                marginBottom: "1.375rem",
              }}>
                {project.description}
              </p>
            </CardItem>

            {/* Tags */}
            <CardItem translateZ={15} style={{ width: "100%" }}>
              <div
                role="list"
                aria-label="Technologies"
                style={{ display: "flex", flexWrap: "wrap", gap: "0.28rem", marginBottom: "1.125rem" }}
              >
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    role="listitem"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.62rem",
                      letterSpacing: "0.07em",
                      textTransform: "uppercase",
                      padding: "4px 10px",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: "6px",
                      color: "#f8fafc",
                      fontWeight: 500,
                      background: "rgba(255,255,255,0.04)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </CardItem>

            {/* Status */}
            <CardItem translateZ={19} style={{ width: "100%" }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "7px",
                paddingTop: "1rem",
                borderTop: "1px solid var(--border)",
              }}>
                {project.liveUrl && <span
                  aria-hidden="true"
                  style={{
                    width: 6, height: 6,
                    borderRadius: "50%",
                    background: "#4ade80",
                    flexShrink: 0,
                    display: "inline-block",
                    animation: "statusPulse 2.4s ease-in-out infinite",
                  }}
                />}
                <a href={project.liveUrl || project.githubUrl} target="_blank" rel="noopener noreferrer" style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.65rem",
                  overflowWrap: "anywhere",
                  letterSpacing: "0.1em",
                  color: "#d4d4d8",
                  fontWeight: 500,
                }}>
                  {project.statusUrl || "View results on GitHub ↗"}
                </a>
              </div>
            </CardItem>

          </div>
        </CardBody>
      </CardContainer>
    </Motion.div>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const shouldReduce = useReducedMotion();
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      style={{
        padding: "clamp(5rem, 10vw, 8rem) clamp(1.5rem, 5vw, 4rem)",
        background: "var(--bg2)",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* Stars background */}
      <div className="absolute inset-0 z-0" aria-hidden="true" style={{ overflow: "hidden" }}>
        <Stars count={80} />
      </div>
      <div ref={headerRef}>

        <Motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.66rem",
            letterSpacing: "0.2em",
            color: "var(--muted)",
            textTransform: "uppercase",
            marginBottom: "0.875rem",
          }}
        >
       
        </Motion.p>

        <Motion.h2
          id="projects-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.58, delay: 0.07, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 5.5vw, 3.75rem)",
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-0.025em",
            marginBottom: "2.25rem",
            color: "#fff",
          }}
        >
          Selected
          <br />
          <em style={{ color: "var(--muted)", fontStyle: "italic" }}>
            projects.
          </em>
        </Motion.h2>

        <Motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.13, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: "clamp(2rem, 4vw, 3rem)" }}
        >
          <FilterTabs active={activeFilter} onChange={setActiveFilter} />
        </Motion.div>

      </div>

      <AnimatePresence mode="sync">
        <Motion.div
          key={activeFilter}
          className="grid md:grid-cols-2 min-[1600px]:grid-cols-4"
          initial={shouldReduce ? {} : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0 } }}
          transition={{ duration: 0.16 }}
          style={{
            gap: "clamp(1rem, 2vw, 1.375rem)",
          }}
        >
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </Motion.div>
      </AnimatePresence>

      <style>{`
        @keyframes statusPulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.4; }
        }
      `}</style>
    </section>
  );
}