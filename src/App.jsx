import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import ProblemSolver from "./components/ProblemSolver";
import WhatIBuild from "./components/WhatIBuild";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { lazy, Suspense } from "react";

const Oscilloscope = lazy(() => import("./components/Oscilloscope"));

export default function App() {
  if (new URLSearchParams(window.location.search).has("scope")) {
    return <Suspense fallback={<p>Loading the experiment…</p>}><Oscilloscope /></Suspense>;
  }
  return (
    <main className="relative min-h-screen" style={{ backgroundColor: "var(--bg)" }}>
      <Navbar />
      <Hero />
      <About />
      <section id="oscilloscope" aria-label="Interactive oscilloscope">
        <Suspense fallback={<p>Loading the oscilloscope…</p>}>
          <Oscilloscope embedded />
        </Suspense>
      </section>
      <Projects />
      <Skills />
      <ProblemSolver />
      <WhatIBuild />
      <Contact />
      <Footer />
    </main>
  );
}
