import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Globe } from "lucide-react";
import type { ProjectId } from "./data/portfolio";
import { LANG_OPTIONS, TRANSLATIONS, type Lang } from "./data/i18n";
import { Layer1Hero } from "./components/Layer1Hero";
import { Layer2Projects } from "./components/Layer2Projects";
import { Layer3Skills } from "./components/Layer3Skills";
import { Layer4Contact } from "./components/Layer4Contact";

const SECTION_IDS = [
  { id: "beranda", code: "01", key: "beranda" as const },
  { id: "proyek", code: "02", key: "proyek" as const },
  { id: "tentang", code: "03", key: "tentang" as const },
  { id: "kontak", code: "04", key: "kontak" as const },
];

export function App() {
  const [selectedProjectId, setSelectedProjectId] = useState<ProjectId>("hobby-kit");
  const [activeSection, setActiveSection] = useState("beranda");
  const [introDone, setIntroDone] = useState(false);
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem("noir-lang");
      if (saved === "id" || saved === "en" || saved === "ja") return saved;
    } catch {
      // Ignore storage access failures
    }
    return "id";
  });

  const tNav = TRANSLATIONS[lang].nav;
  const currentLangShort = LANG_OPTIONS.find((o) => o.id === lang)?.short ?? "ID";

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  const wheelLockRef = useRef(false);
  const wheelTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem("noir-lang", lang);
    } catch {
      // Ignore storage access failures
    }
    document.documentElement.lang = lang;
    document.title = TRANSLATIONS[lang].metaTitle;
  }, [lang]);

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

    for (const sec of SECTION_IDS) {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (window.innerWidth < 768) return;
      if (e.ctrlKey) return;
      if (document.querySelector('[data-modal-open="true"]')) return;
      if (Math.abs(e.deltaY) < 8) return;

      const els = SECTION_IDS.map((s) => document.getElementById(s.id)).filter(
        (el): el is HTMLElement => Boolean(el)
      );
      if (els.length === 0) return;

      let currentIdx = 0;
      let minDist = Infinity;
      els.forEach((el, idx) => {
        const dist = Math.abs(el.getBoundingClientRect().top);
        if (dist < minDist) {
          minDist = dist;
          currentIdx = idx;
        }
      });

      const currentEl = els[currentIdx];
      const rect = currentEl.getBoundingClientRect();
      const goingDown = e.deltaY > 0;

      // Allow scrolling inside sections taller than viewport before snapping away
      if (rect.height > window.innerHeight + 24) {
        if (goingDown && rect.bottom > window.innerHeight + 24) return;
        if (!goingDown && rect.top < -24) return;
      }

      e.preventDefault();
      if (wheelLockRef.current) return;

      const targetIdx = goingDown
        ? Math.min(els.length - 1, currentIdx + 1)
        : Math.max(0, currentIdx - 1);

      if (targetIdx === currentIdx) return;

      wheelLockRef.current = true;
      setActiveSection(SECTION_IDS[targetIdx].id);
      els[targetIdx].scrollIntoView({ behavior: "smooth", block: "start" });

      if (wheelTimerRef.current !== null) {
        window.clearTimeout(wheelTimerRef.current);
      }
      wheelTimerRef.current = window.setTimeout(() => {
        wheelLockRef.current = false;
        wheelTimerRef.current = null;
      }, 680);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("wheel", onWheel);
      if (wheelTimerRef.current !== null) {
        window.clearTimeout(wheelTimerRef.current);
      }
    };
  }, []);

  const cycleLang = () => {
    const order: Lang[] = ["id", "en", "ja"];
    setLang(order[(order.indexOf(lang) + 1) % order.length]);
  };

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

      {/* Floating Section Navigator + 3-Language Switcher */}
      <nav
        aria-label="Navigasi Layar"
        className="fixed bottom-2.5 inset-x-3 md:bottom-2.5 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 z-40 grid grid-cols-[1fr_1fr_1fr_1fr_auto] md:flex md:items-center gap-1 bg-[#0D0D0F]/95 backdrop-blur-xs border border-white/25 p-1 md:px-2 md:py-1 shadow-[4px_4px_0_rgba(230,22,90,0.45)]"
      >
        {SECTION_IDS.map((sec) => {
          const isAct = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => navigateTo(sec.id)}
              className={`min-h-[42px] md:min-h-0 px-1.5 md:px-2.5 py-1.5 md:py-1 font-condensed font-bold text-[10px] md:text-[11px] tracking-[0.08em] md:tracking-[0.14em] transition-colors cursor-pointer focus:outline-none whitespace-nowrap text-center ${
                isAct
                  ? "bg-[#E6165A] text-white"
                  : "text-white/75 hover:text-white active:bg-white/10"
              }`}
            >
              {sec.code} {tNav[sec.key]}
            </button>
          );
        })}

        {/* Desktop 3-Language Switcher (ID | EN | JP) */}
        <div
          role="group"
          aria-label="Language switcher"
          className="hidden md:flex items-center gap-0.5 pl-1.5 ml-1 border-l border-white/20"
        >
          <Globe className="w-3 h-3 text-white/60 mr-1 shrink-0" aria-hidden="true" />
          {LANG_OPTIONS.map((opt) => {
            const isLangAct = lang === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLang(opt.id)}
                title={opt.label}
                aria-pressed={isLangAct}
                className={`px-1.5 py-1 font-condensed font-black text-[10px] tracking-[0.1em] transition-colors cursor-pointer focus:outline-none ${
                  isLangAct
                    ? "bg-[#E6165A] text-white"
                    : "text-white/65 hover:text-white"
                }`}
              >
                {opt.short}
              </button>
            );
          })}
        </div>

        {/* Mobile 1-Tap Language Cycle Button */}
        <button
          type="button"
          onClick={cycleLang}
          aria-label="Change language"
          className="md:hidden min-h-[42px] px-2 flex items-center justify-center gap-1 border-l border-white/20 text-white font-condensed font-black text-[10px] tracking-[0.1em] cursor-pointer focus:outline-none active:bg-white/10"
        >
          <Globe className="w-3 h-3 text-[#E6165A] shrink-0" aria-hidden="true" />
          <span>{currentLangShort}</span>
        </button>
      </nav>

      {/* All 4 Portfolio Layers */}
      <main>
        <Layer1Hero
          selectedProjectId={selectedProjectId}
          onSelectProject={(id) => {
            setSelectedProjectId(id);
          }}
          onNavigate={navigateTo}
          introDone={introDone}
          lang={lang}
        />
        <Layer2Projects
          selectedProjectId={selectedProjectId}
          onSelectProject={setSelectedProjectId}
          onNavigate={navigateTo}
          lang={lang}
        />
        <Layer3Skills onNavigate={navigateTo} lang={lang} />
        <Layer4Contact onNavigate={navigateTo} lang={lang} />
      </main>
    </div>
  );
}

export default App;
