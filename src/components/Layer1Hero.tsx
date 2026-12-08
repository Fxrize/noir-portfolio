import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Eye, Home } from "lucide-react";
import { assetPath, PROFILE, PROJECTS, type ProjectId } from "../data/portfolio";
import {
  ActionStampButton,
  GitHubIcon,
  InkSplatterSvg,
  InstagramIcon,
  StatPill,
} from "./SharedUI";

interface Layer1HeroProps {
  selectedProjectId: ProjectId;
  onSelectProject: (id: ProjectId) => void;
  onNavigate: (sectionId: string) => void;
}

export function Layer1Hero({
  selectedProjectId,
  onSelectProject,
  onNavigate,
}: Layer1HeroProps) {
  const [hoveredThumb, setHoveredThumb] = useState<ProjectId | null>(null);

  // Subtle mouse parallax for hero artwork & watermark
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const artX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const artY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const markX = useTransform(smoothX, [-0.5, 0.5], [12, -12]);

  const activeIndex = Math.max(
    0,
    PROJECTS.findIndex((p) => p.id === selectedProjectId)
  );

  return (
    <section
      id="beranda"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
        mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      className="relative min-h-[100svh] md:min-h-screen w-full overflow-hidden bg-[#F8F8F8] text-[#0D0D0F] border-b-2 border-[#111114]"
    >
      {/* Ink Splatters */}
      <InkSplatterSvg className="absolute -left-6 top-10 w-[340px] opacity-80" />
      <InkSplatterSvg className="absolute right-12 bottom-16 w-[340px] opacity-75" />

      {/* Oversized Subtle "01" Watermark */}
      <motion.div
        style={{ x: markX }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.08, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none select-none absolute left-4 md:left-7 top-24 md:top-20 font-serif-display font-black text-[clamp(110px,14vw,210px)] leading-none text-[#0D0D0F]"
      >
        01
      </motion.div>

      {/* Main Editorial Grid — deliberate mobile stack, unified side-by-side from 768px (md:) upward */}
      <div className="relative mx-auto max-w-[1440px] md:min-h-screen grid grid-cols-1 md:grid-cols-[minmax(230px,27%)_1fr_24px_minmax(280px,33%)] xl:grid-cols-[350px_1fr_30px_460px]">
        {/* LEFT COLUMN */}
        <div className="relative z-10 flex flex-col justify-between px-4 md:px-6 xl:px-9 pt-5 pb-3 md:py-6">
          {/* Mobile-only top social + @FXRIZE bar */}
          <div className="flex md:hidden items-center justify-between gap-2 mb-3">
            <div className="bg-[#0D0D0F] px-2.5 py-1 flex items-center gap-2">
              <span className="font-condensed font-extrabold text-[14px] tracking-[0.12em] text-white">
                {PROFILE.handle}
              </span>
              <span className="font-condensed font-bold text-[10px] text-[#E6165A]">
                CS • AKTIF
              </span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Fxrize"
                className="w-[44px] h-[44px] border-2 border-[#111114] bg-[#F8F8F8] flex items-center justify-center text-[#111114] active:bg-[#0D0D0F] active:text-white"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram yawnn1x_"
                className="w-[44px] h-[44px] border-2 border-[#111114] bg-[#F8F8F8] flex items-center justify-center text-[#111114] active:bg-[#E6165A] active:text-white"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Top-Left GitHub Stats */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="flex flex-wrap items-center gap-3.5"
            >
              {PROFILE.stats.map((s) => (
                <StatPill key={s.label} label={s.label} value={s.value} />
              ))}
            </motion.div>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.25 }}
              style={{ originX: 0 }}
              className="mt-4 h-[1px] w-full bg-[#111114]/35"
            />
          </div>

          {/* Center-Left Identity Block */}
          <div className="mt-5 mb-4 md:my-0">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="space-y-0.5"
            >
              <p className="font-condensed font-bold text-[10px] xl:text-[11px] tracking-[0.2em] text-[#6E6E78]">
                PORTOFOLIO PRIBADI
              </p>
              <p className="font-condensed font-extrabold text-[11px] xl:text-[13px] tracking-[0.08em] text-[#0D0D0F]">
                {PROFILE.rolesLine}
              </p>
            </motion.div>

            <div className="overflow-hidden mt-3">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif-display font-black text-[clamp(48px,6vw,88px)] leading-[0.95] tracking-wider text-[#0D0D0F]"
              >
                {PROFILE.nickname}
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.36 }}
              className="mt-1 font-condensed font-black text-[13px] xl:text-[16px] tracking-[0.16em] text-[#E6165A]"
            >
              {PROFILE.major}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="mt-3 max-w-[310px] font-ui text-[11px] xl:text-[12px] leading-[17px] xl:leading-[18px] text-[#6E6E78]"
            >
              {PROFILE.tagline}
            </motion.p>

            <motion.button
              type="button"
              onClick={() => onNavigate("proyek")}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.52 }}
              whileHover={{ scale: 1.03, backgroundColor: "#0D0D0F", color: "#FFFFFF" }}
              whileTap={{ scale: 0.96 }}
              className="mt-4 md:mt-5 min-h-[44px] inline-flex items-center border-2 border-[#111114] bg-[#F8F8F8] px-4 xl:px-5 py-1.5 font-serif-display font-black text-[15px] xl:text-[18px] tracking-[0.12em] text-[#0D0D0F] transition-colors cursor-pointer"
            >
              LIHAT KARYA
            </motion.button>

            <div className="mt-5 md:mt-8 xl:mt-10 h-[1px] w-full bg-[#111114]/25" />
          </div>

          {/* Bottom-Left Footer (compact on mobile, docked bottom-left on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="hidden md:block space-y-1"
          >
            <p className="font-condensed font-black text-[19px] xl:text-[22px] leading-none tracking-wider text-[#0D0D0F]">
              BAGIAN.01
            </p>
            <p className="font-condensed font-bold text-[13px] xl:text-[15px] leading-tight tracking-[0.12em] text-[#0D0D0F]">
              FULLSTACK &amp; UI/UX
            </p>
            <div className="mt-1.5 w-full max-w-[240px] bg-[#0D0D0F] px-3 py-1 flex items-center justify-between">
              <span className="font-condensed font-extrabold text-[11px] xl:text-[13px] tracking-[0.16em] text-white">
                SIAP BERKOLABORASI
              </span>
              <span className="w-2 h-2 rounded-full bg-[#E6165A] animate-pulse shrink-0" />
            </div>
          </motion.div>
        </div>

        {/* CENTER HERO ARTWORK (Noir Persona 5 — seamless mix-blend-multiply, no wrapper transform/opacity) */}
        <div className="relative flex items-center justify-center px-4 md:px-2 py-2 md:py-3">
          <div className="relative w-full max-w-[340px] sm:max-w-[440px] md:max-w-[520px] h-[340px] sm:h-[440px] md:h-[640px] xl:h-[750px] flex items-center justify-center">
            <motion.img
              src={assetPath("images/noir-protagonist.webp")}
              alt="Noir (Haru Okumura) Persona 5 monochrome ink illustration"
              width={960}
              height={1280}
              decoding="async"
              fetchPriority="high"
              style={{ x: artX, y: artY }}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-contain mix-blend-multiply brightness-[1.03] contrast-[1.04] select-none"
            />
          </div>
        </div>

        {/* MOBILE HORIZONTAL CRIMSON RIBBON */}
        <div className="flex md:hidden relative w-full bg-[#E6165A] text-white overflow-hidden py-1.5 z-10">
          <div className="w-max flex items-center animate-marquee-left">
            {[0, 1].map((track) => (
              <div key={track} className="flex items-center shrink-0">
                {[0, 1, 2].map((idx) => (
                  <span
                    key={idx}
                    className="px-4 font-ui font-bold text-[9px] tracking-[0.24em] uppercase whitespace-nowrap"
                  >
                    NOIR • UI/UX DESIGNER • FULLSTACK DEVELOPER • COMPUTER SCIENCE •
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* VERTICAL CRIMSON RIBBON WITH SEAMLESS INFINITE MARQUEE */}
        <div className="hidden md:flex relative bg-[#E6165A] text-white overflow-hidden z-10">
          <div className="absolute top-0 left-0 right-0 h-max flex flex-col items-center animate-marquee-up">
            {[0, 1].map((track) => (
              <div key={track} className="flex flex-col items-center shrink-0">
                {[0, 1, 2, 3].map((idx) => (
                  <span
                    key={idx}
                    className="py-6 font-ui font-bold text-[8px] xl:text-[9px] tracking-[0.26em] uppercase whitespace-nowrap"
                    style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                  >
                    NOIR • UI/UX DESIGNER • FULLSTACK DEVELOPER • COMPUTER SCIENCE •
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="relative z-10 flex flex-col justify-between px-4 md:px-5 xl:px-7 pt-5 pb-16 md:py-6">
          {/* Top-Right Social & Handle Plate (desktop only; mobile uses top strip) */}
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="hidden md:flex items-center justify-end gap-2.5"
          >
            <motion.a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Fxrize"
              whileHover={{ y: -2, backgroundColor: "#0D0D0F", color: "#FFFFFF" }}
              whileTap={{ scale: 0.94 }}
              className="w-[34px] h-[34px] border-2 border-[#111114] bg-[#F8F8F8] flex items-center justify-center text-[#111114] transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
            </motion.a>
            <motion.a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram yawnn1x_"
              whileHover={{ y: -2, backgroundColor: "#E6165A", color: "#FFFFFF", borderColor: "#E6165A" }}
              whileTap={{ scale: 0.94 }}
              className="w-[34px] h-[34px] border-2 border-[#111114] bg-[#F8F8F8] flex items-center justify-center text-[#111114] transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
            </motion.a>
            <div className="flex flex-col items-start">
              <div className="bg-[#0D0D0F] px-3 py-1">
                <span className="font-condensed font-extrabold text-[17px] leading-none tracking-[0.12em] text-white">
                  {PROFILE.handle}
                </span>
              </div>
              <div className="mt-1 flex items-center gap-2">
                <span className="font-condensed font-bold text-[11px] text-[#0D0D0F]">
                  CS • AKTIF
                </span>
                <div className="w-[96px] h-[5px] bg-[#D4D4DC] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "80%" }}
                    transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
                    className="h-full bg-[#E6165A]"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Middle Interactive 3-Card Project Thumbnail Carousel */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="my-2 md:my-0"
          >
            {/* Micro Status Icons */}
            <div className="flex items-center gap-2.5 mb-3.5">
              <span className="w-3.5 h-3.5 rounded-full border-[1.5px] border-[#111114] flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E6165A]" />
              </span>
              <span className="w-3 h-3 border-[1.5px] border-[#111114] rotate-45" />
              <span className="w-3 h-3 border-[1.5px] border-[#111114]" />
              <span className="font-condensed font-bold text-[11px] tracking-widest text-[#6E6E78] ml-auto">
                PILIH PROYEK
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 xl:gap-3.5 items-center">
              {PROJECTS.map((proj) => {
                const isActive = proj.id === selectedProjectId;
                const isHovered = hoveredThumb === proj.id;
                return (
                  <motion.button
                    key={proj.id}
                    type="button"
                    onClick={() => onSelectProject(proj.id)}
                    onMouseEnter={() => setHoveredThumb(proj.id)}
                    onMouseLeave={() => setHoveredThumb(null)}
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.96 }}
                    className={`relative overflow-hidden bg-[#1C1C22] text-left cursor-pointer transition-all focus:outline-none ${
                      isActive
                        ? "h-[142px] sm:h-[168px] xl:h-[214px] border-[3px] border-[#E6165A] shadow-[0_10px_24px_rgba(230,22,90,0.24)]"
                        : "h-[124px] sm:h-[145px] xl:h-[188px] border-2 border-[#111114] opacity-85 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={proj.image}
                      alt={proj.title}
                      decoding="async"
                      className={`w-full h-full object-cover transition-transform duration-300 ${
                        isHovered || isActive ? "scale-105" : "scale-100"
                      }`}
                    />
                    {isActive && (
                      <motion.div
                        layoutId="hero-thumb-caption"
                        className="absolute bottom-0 inset-x-0 bg-[#E6165A] py-1 px-1.5 text-center"
                      >
                        <span className="font-condensed font-bold text-[11px] xl:text-[12px] tracking-wider text-white block truncate">
                          {proj.title}
                        </span>
                      </motion.div>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Architectural Indicator Bar */}
            <div className="mt-3.5 relative h-3.5 w-full bg-[#0D0D0F] overflow-hidden">
              <motion.div
                animate={{ left: `${(activeIndex / PROJECTS.length) * 100}%` }}
                style={{ width: `${100 / PROJECTS.length}%` }}
                transition={{ type: "spring", stiffness: 320, damping: 28 }}
                className="absolute top-0 bottom-0 bg-[#E6165A]"
              />
            </div>

            {/* Compact Active Project Readout */}
            <div className="mt-2.5 flex items-center justify-between text-[11px]">
              <span className="font-condensed font-black tracking-[0.14em] text-[#0D0D0F]">
                {PROJECTS[activeIndex]?.title}
              </span>
              <span className="font-ui font-semibold text-[10px] tracking-[0.12em] text-[#6E6E78]">
                {PROJECTS[activeIndex]?.tag}
              </span>
            </div>
          </motion.div>

          {/* Bottom-Right JELAJAHI & Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="mt-5 md:mt-0 flex flex-col sm:flex-row md:flex-col items-stretch sm:items-end justify-between gap-4 md:gap-3"
          >
            <div className="md:hidden flex items-center justify-between gap-2 border-t border-[#111114]/15 pt-3">
              <p className="font-condensed font-black text-[15px] leading-none text-[#0D0D0F]">
                BAGIAN.01
              </p>
              <div className="bg-[#0D0D0F] px-2.5 py-1 inline-flex items-center gap-1.5">
                <span className="font-condensed font-bold text-[10px] tracking-[0.14em] text-white">
                  SIAP BERKOLABORASI
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#E6165A] animate-pulse" />
              </div>
            </div>
            <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between gap-2">
              <div className="flex items-center gap-3 sm:order-2">
                <button
                  type="button"
                  onClick={() => onNavigate("proyek")}
                  className="min-h-[44px] md:min-h-0 px-1 inline-flex items-center gap-1.5 font-condensed font-bold text-[12px] tracking-[0.14em] text-[#0D0D0F] hover:text-[#E6165A] transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  KARYA
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("tentang")}
                  className="min-h-[44px] md:min-h-0 px-1 inline-flex items-center gap-1.5 font-condensed font-bold text-[12px] tracking-[0.14em] text-[#0D0D0F] hover:text-[#E6165A] transition-colors cursor-pointer"
                >
                  <Home className="w-3.5 h-3.5" />
                  TENTANG
                </button>
              </div>
              <div className="sm:order-1">
                <ActionStampButton
                  echo="JELAJAHI"
                  label="JELAJAHI"
                  onClick={() => onNavigate("proyek")}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
