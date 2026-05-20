import { useEffect, useState } from "react";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Resume } from "./components/Resume";
import { SideNav } from "./components/SideNav";
import { TopBar } from "./components/TopBar";
import { NAV, PROFILE } from "./data/portfolio";
import { initStarfield } from "./starfield";

export function App() {
  const [active, setActive] = useState("entry");

  useEffect(() => {
    const cleanup = initStarfield();
    return cleanup;
  }, []);

  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="app">
      <TopBar />
      <SideNav active={active} onJump={jumpTo} />
      <main className="content">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Resume />
        <Contact />
        <footer className="footer mono">
          <span>© 2026 {PROFILE.name}</span>
          <span className="dotsep">·</span>
          <span>Built with HTML, CSS, and a small amount of starlight.</span>
        </footer>
      </main>
    </div>
  );
}
