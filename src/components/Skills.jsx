import { useRef } from "react";
import { motion as Motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Meteors } from "./ui/meteors";
import { skills } from "@/data/skills";
import { projects } from "@/data/projects";

function SkillGroup({ group }) {
  const project = projects.find((entry) => entry.id === group.projectId);

  return (
    <div>
      <h3 className="font-mono text-xs uppercase tracking-widest text-white">
        {group.group}
      </h3>
      <a
        className="mt-2 mb-4 inline-flex items-center gap-1 text-sm text-[var(--muted)] underline underline-offset-4 hover:text-white"
        href={project.liveUrl || project.githubUrl}
      >
        {project.name}<ArrowUpRight size={14} aria-hidden="true" />
      </a>
      <dl className="space-y-4 border-t border-[var(--border)] pt-4">
        {group.items.map((item) => (
          <div key={item.name}>
            <dt className="text-base font-medium text-white">{item.name}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{item.use}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function Skills() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      style={{
        position: "relative",
        padding: "clamp(5rem, 10vw, 8rem) clamp(1.5rem, 5vw, 4rem)",
        background: "var(--bg)",
        overflow: "hidden",
        zIndex: 1,
      }}
    >
      {/* ── Meteors background - subtle, lower count than Hero ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <Meteors count={10} />
      </div>

      {/* Radial vignette so meteors don't fight text */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(6,6,8,0.7) 100%)",
        }}
      />

      {/* All content above meteors */}
      <div style={{ position: "relative", zIndex: 2 }}>

        {/* Header */}
        <div ref={headerRef}>
          <Motion.h2
            id="skills-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.58, delay: 0.07, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 5.5vw, 3.75rem)",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              marginBottom: "clamp(3rem, 6vw, 5rem)",
              color: "#fff",
            }}
          >
            What I work
            <br />
            <em style={{ color: "var(--muted)", fontStyle: "italic" }}>
              with.
            </em>
          </Motion.h2>
        </div>

        {/* Skills grid - 2 columns desktop, 1 column mobile */}
        <div className="grid md:grid-cols-2" style={{ gap: "clamp(2.5rem, 5vw, 4rem) clamp(3rem, 6vw, 6rem)",
          }}
        >
          {skills.map((group) => <SkillGroup key={group.group} group={group} />)}
        </div>

      </div>
    </section>
  );
}