import { projects } from "@/data/projects";
import { useRef } from "react";
import { motion as Motion, useInView, useReducedMotion } from "framer-motion";
import { Meteors } from "@/components/ui/meteors";
import { Stars } from "@/components/ui/stars";

const stats = [
  { value: "ECE",  label: "Degree" },
  { value: projects.length, label: "Projects" },
  { value: "100+", label: "LeetCode problems" },
];

export default function About() {
  const sectionRef   = useRef(null);
  const isInView     = useInView(sectionRef, { once: true, margin: "-100px" });
  const shouldReduce = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    initial:    { opacity: 0, y: shouldReduce ? 0 : 30 },
    animate:    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduce ? 0 : 30 },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
  });

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="About me"
      style={{
        padding: "8rem 0",
        backgroundColor: "var(--bg)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Meteors background */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Stars count={80} />
        <Meteors count={12} />
      </div>

      <div
        className="mx-auto w-full max-w-7xl"
        style={{ padding: "0 clamp(1.5rem, 5vw, 5rem)", position: "relative", zIndex: 1 }}
      >
        <div className="about-grid">

          {/* ── LEFT - photo ring ── */}
          <Motion.div {...fadeUp(0.1)} className="flex justify-center items-center">
            <div className="relative flex items-center justify-center" style={{ width: 260, height: 260 }}>

              <Motion.div
                aria-hidden="true"
                style={{
                  position:     "absolute",
                  inset:        0,
                  borderRadius: "50%",
                  background:   "conic-gradient(from 0deg, transparent 60%, rgba(255,255,255,0.35) 70%, transparent 80%)",
                }}
                animate={shouldReduce ? {} : { rotate: 360 }}
                transition={{ duration: 4, ease: "linear", repeat: Infinity }}
              />

              <div style={{
                position:     "absolute",
                inset:        0,
                borderRadius: "50%",
                border:       "1px solid var(--border2)",
              }} />

              <div style={{
                position:     "absolute",
                inset:        8,
                borderRadius: "50%",
                border:       "1px solid var(--border)",
                overflow:     "hidden",
                background:   "var(--bg3)",
              }}>
                <img
                  src="https://res.cloudinary.com/dhysr3yfi/image/upload/w_540,h_540,c_fill,g_face,f_auto,q_auto/v1787567936/Rajat_dhiman_u2db6k.jpg"
                  alt="Rajat Dhiman"
                  style={{
                    width:        "100%",
                    height:       "100%",
                    objectFit:    "cover",
                    borderRadius: "50%",
                    display:      "block",
                  }}
                  loading="lazy"
                />
              </div>
            </div>
          </Motion.div>

          {/* ── RIGHT - text + stats ── */}
          <div>
            <Motion.p {...fadeUp(0)} style={{
              fontFamily:    "'JetBrains Mono', monospace",
              fontSize:      "0.6rem",
              letterSpacing: "0.2em",
              color:         "var(--foreground)",
              textTransform: "uppercase",
              marginBottom:  "1rem",
            }}>
             About Me
            </Motion.p>

            <Motion.h2 {...fadeUp(0.1)} style={{
              fontFamily:    "'Playfair Display', serif",
              fontSize:      "clamp(2rem, 4vw, 3.5rem)",
              fontWeight:    700,
              lineHeight:    1.1,
              letterSpacing: "-0.02em",
              marginBottom:  "2rem",
            }}>
              Electronics{" "}
              <span style={{ color: "var(--muted)", fontStyle: "italic" }}>
                and programming.
              </span>
            </Motion.h2>

            <Motion.p {...fadeUp(0.18)} style={{
              fontFamily:   "'DM Sans', sans-serif",
              fontSize:     "1rem",
              lineHeight:   1.8,
              color:        "var(--muted)",
              marginBottom: "1.25rem",
            }}>
              I graduated from GB Pant Engineering College with a degree in electronics and communication engineering. In my final year, I worked on removing noise from PET scans. The tricky part was keeping the fine details that get blurred when you smooth an image.
            </Motion.p>

            <Motion.p {...fadeUp(0.24)} style={{
              fontFamily:   "'DM Sans', sans-serif",
              fontSize:     "1rem",
              lineHeight:   1.8,
              color:        "var(--muted)",
              marginBottom: "2.5rem",
            }}>
              I’ve also worked remotely as an Associate Software Trainee, from August to October 2026. My own projects range from a search tool for PDFs to a booking system for a travel business in Uttarakhand.
            </Motion.p>

            <Motion.div
              {...fadeUp(0.32)}
              style={{
                display:             "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap:                 "0.5rem",
              }}
            >
              {stats.map((stat, i) => (
                <Motion.div
                  key={stat.label}
                  initial={{  opacity: 0, y: shouldReduce ? 0 : 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduce ? 0 : 20 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.38 + i * 0.08 }}
                  style={{
                    background:   "var(--glass)",
                    border:       "1px solid var(--border)",
                    borderRadius: "12px",
                    padding:      "1rem 0.25rem",
                    textAlign:    "center",
                  }}
                >
                  <span style={{
                    display:    "block",
                    fontFamily: "'Playfair Display', serif",
                    fontSize:   "clamp(1.25rem, 5vw, 2rem)",
                    fontWeight: 700,
                    color:      "#fff",
                    lineHeight: 1,
                  }}>
                    {stat.value}
                  </span>
                  <span style={{
                    display:       "block",
                    fontFamily:    "'JetBrains Mono', monospace",
                    fontSize:      "0.6rem",
                    letterSpacing: "0.1em",
                    color:         "var(--muted)",
                    textTransform: "uppercase",
                    marginTop:     "0.4rem",
                  }}>
                    {stat.label}
                  </span>
                </Motion.div>
              ))}
            </Motion.div>
          </div>

        </div>
      </div>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: clamp(2rem, 5vw, 5rem);
          align-items: center;
        }
        @media (max-width: 767px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          #about .mx-auto {
            padding: 0 1.25rem !important;
          }
        }
      `}</style>
    </section>
  );
}