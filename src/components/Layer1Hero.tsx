import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Eye, Home, RotateCcw } from "lucide-react";
import { assetPath, PROFILE, PROJECTS, type ProjectId } from "../data/portfolio";
import { TRANSLATIONS, type Lang } from "../data/i18n";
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
  introDone: boolean;
  lang: Lang;
}

export function Layer1Hero({
  selectedProjectId,
  onSelectProject,
  onNavigate,
  introDone,
  lang,
}: Layer1HeroProps) {
  const t = TRANSLATIONS[lang].hero;
  const [hoveredThumb, setHoveredThumb] = useState<ProjectId | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoEnded, setVideoEnded] = useState(false);

  useEffect(() => {
    if (!introDone) return;
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const seekEnd = () => {
        video.currentTime = Math.max(0, (video.duration || 3) - 0.05);
        setVideoEnded(true);
      };
      if (video.readyState >= 1) {
        seekEnd();
      } else {
        video.addEventListener("loadedmetadata", seekEnd, { once: true });
      }
      return;
    }

    video.currentTime = 0;
    setVideoEnded(false);
    video.play().catch(() => {});
  }, [introDone]);

  // Subtle mouse parallax for hero artwork & watermark
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const artX = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const artY = useTransform(smoothY, [-0.5, 0.5], [-4, 4]);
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
      className="relative min-h-[100svh] md:min-h-screen w-full overflow-hidden bg-[#F8F8F8] text-[#0D0D0F] border-b-2 border-[#111114] md:snap-start md:snap-always"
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

      {/* Main 2-Column Editorial Grid separated by the Crimson Ribbon */}
      <div className="relative mx-auto max-w-[1440px] md:min-h-screen grid grid-cols-1 md:grid-cols-[minmax(285px,35%)_24px_1fr] xl:grid-cols-[440px_28px_1fr]">
        {/* LEFT COLUMN */}
        <div className="relative z-10 flex flex-col justify-between px-4 md:px-6 xl:px-10 pt-5 pb-4 md:pt-4 md:pb-20">
          {/* Mobile-only top social + @FXRIZE bar */}
          <div className="flex md:hidden items-center justify-between gap-2 mb-3">
            <div className="bg-[#0D0D0F] px-2.5 py-1 flex items-center">
              <span className="font-condensed font-extrabold text-[14px] tracking-[0.12em] text-white">
                {PROFILE.handle}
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
              {t.stats.map((s) => (
                <StatPill key={s.label} label={s.label} value={s.value} suffix={s.suffix} />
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
              <p className="font-condensed font-extrabold text-[11px] xl:text-[13px] tracking-[0.08em] text-[#0D0D0F]">
                {PROFILE.rolesLine}
              </p>
            </motion.div>

            <div className="overflow-hidden mt-3">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif-display font-black text-[clamp(50px,6.2vw,92px)] leading-[0.95] tracking-wider text-[#0D0D0F]"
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
              {t.major}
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
              className="mt-4 md:mt-5 min-h-[44px] inline-flex items-center border-2 border-[#111114] bg-[#F8F8F8] px-4 xl:px-5 py-1.5 font-serif-display font-black text-[15px] xl:text-[18px] tracking-[0.12em] text-[#0D0D0F] transition-colors cursor-pointer"
            >
              {t.viewWork}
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
              {t.sectionLabel}
            </p>
            <p className="font-condensed font-bold text-[13px] xl:text-[15px] leading-tight tracking-[0.12em] text-[#0D0D0F]">
              FULLSTACK &amp; UI/UX
            </p>
            <div className="mt-1.5 w-full max-w-[240px] bg-[#0D0D0F] px-3 py-1 flex items-center justify-between">
              <span className="font-condensed font-extrabold text-[11px] xl:text-[13px] tracking-[0.16em] text-white">
                {t.openToCollab}
              </span>
              <span className="w-2 h-2 rounded-full bg-[#E6165A] animate-pulse shrink-0" />
            </div>
          </motion.div>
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

        {/* RIGHT COLUMN (Wide 16:9 Video Stage + Integrated 3-Card Project Strip + Compact Footer) */}
        <div className="relative z-10 flex flex-col justify-between gap-3 md:gap-2.5 xl:gap-4 px-4 md:px-6 xl:px-10 pt-4 pb-24 md:pt-4 md:pb-20">
          {/* Top-Right Bar: Geometric Micro Status + Social & Handle Plate */}
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="hidden md:flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-3.5 h-3.5 rounded-full border-[1.5px] border-[#111114] flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E6165A]" />
              </span>
              <span className="w-3 h-3 border-[1.5px] border-[#111114] rotate-45" />
              <span className="w-3 h-3 border-[1.5px] border-[#111114]" />
            </div>

            <div className="flex items-center gap-2.5">
              <motion.a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Fxrize"
                whileHover={{ y: -2, backgroundColor: "#0D0D0F", color: "#FFFFFF" }}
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
                className="w-[34px] h-[34px] border-2 border-[#111114] bg-[#F8F8F8] flex items-center justify-center text-[#111114] transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </motion.a>
              <div className="h-[34px] flex items-center bg-[#0D0D0F] px-3">
                <span className="font-condensed font-extrabold text-[17px] leading-none tracking-[0.12em] text-white">
                  {PROFILE.handle}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Upper-Center Wide 16:9 Hero Video Stage */}
          <div className="w-full max-w-[640px] xl:max-w-[700px] mx-auto">
            <motion.div
              style={{ x: artX, y: artY }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="group relative w-full aspect-video border-[3px] border-[#0D0D0F] bg-[#0D0D0F] shadow-[6px_6px_0_#E6165A] xl:shadow-[8px_8px_0_#E6165A] overflow-hidden"
            >
              <video
                ref={videoRef}
                src={assetPath("videos/noir-hero-intro.mp4")}
                poster={assetPath("images/noir-hero-poster.webp")}
                muted
                playsInline
                preload="auto"
                onEnded={(e) => {
                  e.currentTarget.pause();
                  setVideoEnded(true);
                }}
                className={`w-full h-full object-cover block select-none transition-[filter] duration-1000 ease-out ${
                  videoEnded
                    ? "grayscale contrast-[1.18] brightness-[1.03] group-hover:grayscale-0 group-hover:contrast-[1.04] group-hover:brightness-100"
                    : "grayscale-0 contrast-[1.04] saturate-[1.06]"
                }`}
              />

              {/* Top-Left Scene Badge */}
              <div className="absolute top-0 left-0 bg-[#0D0D0F]/85 border-b border-r border-white/20 px-2.5 py-0.5 inline-flex items-center gap-1.5 pointer-events-none">
                {!videoEnded && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E6165A] animate-pulse" />
                )}
                <span className="font-condensed font-bold text-[10px] tracking-[0.18em] text-white">
                  {videoEnded ? "NOIR // ADIEU" : t.liveIntro}
                </span>
              </div>

              {videoEnded && (
                <button
                  type="button"
                  onClick={() => {
                    const v = videoRef.current;
                    if (!v) return;
                    v.currentTime = 0;
                    setVideoEnded(false);
                    v.play().catch(() => {});
                  }}
                  className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 bg-[#0D0D0F]/85 hover:bg-[#E6165A] text-white px-2.5 py-1 border border-white/25 font-condensed font-bold text-[11px] tracking-[0.14em] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  {t.replay}
                </button>
              )}
            </motion.div>
          </div>

          {/* Lower Integrated 3-Card Project Catalog & Action Row */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="w-full max-w-[640px] xl:max-w-[700px] mx-auto"
          >
            {/* Compact Header Line */}
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="font-condensed font-bold text-[11px] tracking-[0.18em] text-[#6E6E78]">
                {t.selectProject}
              </span>
              <div className="flex items-center gap-2 text-[11px]">
                <span className="font-condensed font-black tracking-[0.14em] text-[#0D0D0F]">
                  {PROJECTS[activeIndex]?.title}
                </span>
                <span className="text-[#111114]/35">•</span>
                <span className="font-ui font-semibold text-[10px] tracking-[0.12em] text-[#6E6E78]">
                  {PROJECTS[activeIndex]?.tag}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 xl:gap-3.5 items-end">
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
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className={`relative h-[104px] sm:h-[118px] xl:h-[130px] overflow-hidden bg-[#1C1C22] text-left cursor-pointer transition-colors focus:outline-none ${
                      isActive
                        ? "border-[3px] border-[#E6165A] shadow-[0_8px_20px_rgba(230,22,90,0.22)]"
                        : "border-2 border-[#111114] opacity-85 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={proj.thumbImage ?? proj.image}
                      alt={proj.title}
                      decoding="async"
                      className={`w-full h-full object-cover transition-transform duration-300 ${
                        isHovered || isActive ? "scale-105" : "scale-100"
                      }`}
                    />
                    {isActive && (
                      <motion.div
                        layoutId="hero-thumb-caption"
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="absolute bottom-0 inset-x-0 bg-[#E6165A] py-0.5 px-1.5 text-center"
                      >
                        <span className="font-condensed font-bold text-[10px] xl:text-[11px] tracking-wider text-white block truncate">
                          {proj.title}
                        </span>
                      </motion.div>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Architectural Indicator Bar */}
            <div className="mt-2.5 relative h-2.5 w-full bg-[#0D0D0F] overflow-hidden">
              <motion.div
                animate={{ left: `${(activeIndex / PROJECTS.length) * 100}%` }}
                style={{ width: `${100 / PROJECTS.length}%` }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="absolute top-0 bottom-0 bg-[#E6165A]"
              />
            </div>

            {/* Bottom Action Row */}
            <div className="mt-3.5 flex flex-col sm:flex-row items-stretch sm:items-center sm:justify-end gap-3 sm:gap-5">
              <div className="md:hidden flex items-center justify-between gap-2 border-t border-[#111114]/15 pt-3">
                <p className="font-condensed font-black text-[15px] leading-none text-[#0D0D0F]">
                  {t.sectionLabel}
                </p>
                <div className="bg-[#0D0D0F] px-2.5 py-1 inline-flex items-center gap-1.5">
                  <span className="font-condensed font-bold text-[10px] tracking-[0.14em] text-white">
                    {t.openToCollab}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E6165A] animate-pulse" />
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-5">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate("proyek")}
                    className="min-h-[44px] md:min-h-0 px-1 inline-flex items-center gap-1.5 font-condensed font-bold text-[12px] tracking-[0.14em] text-[#0D0D0F] hover:text-[#E6165A] transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {t.quickWork}
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate("tentang")}
                    className="min-h-[44px] md:min-h-0 px-1 inline-flex items-center gap-1.5 font-condensed font-bold text-[12px] tracking-[0.14em] text-[#0D0D0F] hover:text-[#E6165A] transition-colors cursor-pointer"
                  >
                    <Home className="w-3.5 h-3.5" />
                    {t.quickAbout}
                  </button>
                </div>

                <ActionStampButton
                  echo={t.explore}
                  label={t.explore}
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
