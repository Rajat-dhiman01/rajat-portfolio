// src/components/Navbar.jsx
import { useEffect, useState } from "react";
import { motion as Motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { SiGithub, SiX } from "@icons-pack/react-simple-icons";
import { Menu as IconMenu2, X as IconX, ArrowUpRight } from "lucide-react";
import { socials } from "@/data/socials";

const navLinks = [
  { label: "About",    href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills",   href: "#skills" },
  { label: "DSA",      href: "#dsa" },
  { label: "Contact",  href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 50);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    const close = () => setMenuOpen(false);
    const onKey = (event) => {
      if (event.key === "Escape") close();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const headerSolid = scrolled || menuOpen;

  return (
    <>
      <Motion.header
        role="banner"
        initial={{ y: shouldReduce ? 0 : -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          backgroundColor: headerSolid ? "rgba(6,6,8,0.92)" : "transparent",
          backdropFilter: headerSolid ? "blur(10px)" : "none",
          WebkitBackdropFilter: headerSolid ? "blur(10px)" : "none",
          borderBottom: headerSolid ? "1px solid var(--border)" : "1px solid transparent",
          transition: "background-color 0.35s ease, border-color 0.35s ease",
        }}
        className="fixed top-0 left-0 right-0 z-50 w-full py-2"
      >
        <nav
          aria-label="Main navigation"
          className="mx-auto flex items-center justify-between px-5 py-4 md:px-10 lg:px-16 max-w-7xl relative"
        >
          {/* Logo -- left */}
          <a
            href="#hero"
            aria-label="Rajat Dhiman home"
            onClick={closeMenu}
            className="flex items-center group relative z-10 transition-transform duration-300 hover:scale-[1.02]"
          >
            <div className="relative w-11 h-11 rounded-full overflow-hidden border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.03)] group-hover:border-white/30 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-300 bg-[var(--bg)]">
              <img
                src="https://res.cloudinary.com/dhysr3yfi/image/upload/w_96,h_96,c_fill,f_auto,q_auto/v1775495635/rajat_pfp_plea4r.png"
                alt="Rajat Dhiman"
                className="w-full h-full object-cover"
              />
            </div>
          </a>

          {/* Desktop nav links -- center */}
          <ul
            className="hidden md:flex items-center gap-4 lg:gap-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
            role="list"
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative transition-colors duration-200 group"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.75rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "rgba(255, 255, 255, 0.7)",
                    fontWeight: 500,
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "#ffffff"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255, 255, 255, 0.7)"; }}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-0 h-px w-0 bg-white transition-all duration-200 group-hover:w-full"
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop socials -- right */}
          <div className="hidden md:flex items-center gap-3 relative z-10">
            {[
              { href: socials.twitter, icon: <SiX size={15} />, label: "Twitter" },
              { href: socials.github, icon: <SiGithub size={15} />, label: "GitHub" },
              { href: socials.leetcode, text: "LC", label: "LeetCode" },
            ].map((item, i) => (
              <a
                key={i}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="flex items-center justify-center w-[36px] h-[36px] rounded-lg transition-all duration-200"
                style={{ color: "var(--muted)", border: "1px solid var(--border)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#ffffff";
                  e.currentTarget.style.borderColor = "var(--border2)";
                  e.currentTarget.style.background = "var(--glass2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--muted)";
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.background = "transparent";
                }}
              >
                {item.text ? (
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", fontWeight: 500, letterSpacing: "0.05em" }}>
                    {item.text}
                  </span>
                ) : (
                  item.icon
                )}
              </a>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            className="flex md:hidden items-center justify-center w-9 h-9 rounded-lg transition-colors duration-200 relative z-10"
            style={{ color: "var(--muted)", border: "1px solid var(--border)" }}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <IconX size={18} strokeWidth={1.5} /> : <IconMenu2 size={18} strokeWidth={1.5} />}
          </button>
        </nav>
      </Motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <Motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={closeMenu}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto pt-24 px-6 pb-10 md:hidden"
            style={{
              backgroundColor: "rgba(6,6,8,0.97)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          >
            <ul className="flex flex-col flex-1" role="list" onClick={(e) => e.stopPropagation()}>
              {navLinks.map((link, i) => (
                <Motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: shouldReduce ? 0 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b"
                  style={{ borderColor: "var(--border)" }}
                >
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="group flex items-center justify-between py-5"
                  >
                    <span className="flex items-baseline gap-3">
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "0.65rem",
                          color: "var(--muted2)",
                          letterSpacing: "0.05em",
                        }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className="transition-colors duration-200"
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: "1.5rem",
                          fontWeight: 700,
                          letterSpacing: "-0.01em",
                          color: "var(--muted)",
                        }}
                      >
                        {link.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.75}
                      className="transition-all duration-200 -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      style={{ color: "var(--muted)" }}
                    />
                  </a>
                </Motion.li>
              ))}
            </ul>

            <Motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-4 pt-6"
            >
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                onClick={closeMenu}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg transition-colors duration-200"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.75rem",
                  color: "var(--muted)",
                  border: "1px solid var(--border)",
                }}
              >
                <SiGithub size={15} />
                github.com/Rajat-dhiman01
              </a>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
}