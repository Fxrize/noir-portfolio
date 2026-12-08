import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import type { ProjectId } from "./data/portfolio";
import { Layer1Hero } from "./components/Layer1Hero";
import { Layer2Projects } from "./components/Layer2Projects";
import { Layer3Skills } from "./components/Layer3Skills";
import { Layer4Contact } from "./components/Layer4Contact";

const SECTIONS = [
  { id: "beranda", code: "01", label: "BERANDA" },
  { id: "proyek", code: "02", label: "KARYA" },
  { id: "tentang", code: "03", label: "SKILL" },
  { id: "kontak", code: "04", label: "KONTAK" },
];

export function App() {
  const [selectedProjectId, setSelectedProjectId] = useState<ProjectId>("hobby-kit");
  const [activeSection, setActiveSection] = useState("beranda");
  const [introDone, setIntroDone] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroDone(true), 250);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { threshold: 0.45 }
    );

    for (const sec of SECTIONS) {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const navigateTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative bg-[#0D0D0F] min-h-screen">
      {/* Opening Persona-style Crimson/Ink Curtain */}
      <AnimatePresence>
        {!introDone && (
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-50 bg-[#0D0D0F] flex items-center justify-center border-b-[6px] border-[#E6165A]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <span className="font-serif-display font-black text-[48px] tracking-[0.18em] text-white block">
                NOIR
              </span>
              <span className="font-condensed font-bold text-[12px] tracking-[0.3em] text-[#E6165A]">
                @FXRIZE • PORTFOLIO
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Crimson Scroll Progress Bar */}
      <motion.div
        style={{ scaleX, originX: 0 }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#E6165A] z-40 pointer-events-none"
      />

      {/* Floating Section Navigator (Mobile Bottom Dock + Desktop Bottom-Center Pill) */}
      <nav
        aria-label="Navigasi Layar"
        className="fixed bottom-2.5 inset-x-3 md:bottom-4 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 z-40 grid grid-cols-4 md:flex md:items-center gap-1 bg-[#0D0D0F]/95 backdrop-blur-xs border border-white/25 p-1 md:px-2 md:py-1 shadow-[4px_4px_0_rgba(230,22,90,0.45)]"
      >
        {SECTIONS.map((sec) => {
          const isAct = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => navigateTo(sec.id)}
              className={`min-h-[42px] md:min-h-0 px-1.5 md:px-2.5 py-1.5 md:py-1 font-condensed font-bold text-[10px] md:text-[11px] tracking-[0.1em] md:tracking-[0.14em] transition-colors cursor-pointer focus:outline-none whitespace-nowrap text-center ${
                isAct
                  ? "bg-[#E6165A] text-white"
                  : "text-white/75 hover:text-white active:bg-white/10"
              }`}
            >
              {sec.code} {sec.label}
            </button>
          );
        })}
      </nav>

      {/* All 4 Portfolio Layers */}
      <main>
        <Layer1Hero
          selectedProjectId={selectedProjectId}
          onSelectProject={(id) => {
            setSelectedProjectId(id);
          }}
          onNavigate={navigateTo}
        />
        <Layer2Projects
          selectedProjectId={selectedProjectId}
          onSelectProject={setSelectedProjectId}
          onNavigate={navigateTo}
        />
        <Layer3Skills onNavigate={navigateTo} />
        <Layer4Contact onNavigate={navigateTo} />
      </main>
    </div>
  );
}

export default App;
