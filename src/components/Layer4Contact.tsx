import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CloudRain, Link2, Mail, MapPin, Terminal } from "lucide-react";
import { assetPath, PROFILE } from "../data/portfolio";
import { TRANSLATIONS, type Lang } from "../data/i18n";
import { RainCanvas, type RainIntensity } from "./RainCanvas";
import { GitHubIcon, InstagramIcon } from "./SharedUI";

export function Layer4Contact({
  onNavigate,
  lang,
}: {
  onNavigate: (id: string) => void;
  lang: Lang;
}) {
  const [rainMode, setRainMode] = useState<RainIntensity>("heavy");
  const [toast, setToast] = useState<string | null>(null);
  const t = TRANSLATIONS[lang].contact;

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  // Keyboard shortcuts [G] GitHub & [I] Instagram
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key.toLowerCase() === "g") {
        showToast(t.toastOpenGithub);
        window.open(PROFILE.githubUrl, "_blank", "noopener,noreferrer");
      } else if (e.key.toLowerCase() === "i") {
        showToast(t.toastOpenIg);
        window.open(PROFILE.instagramUrl, "_blank", "noopener,noreferrer");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [t.toastOpenGithub, t.toastOpenIg]);

  const cycleRain = () => {
    setRainMode((prev) =>
      prev === "heavy" ? "light" : prev === "light" ? "off" : "heavy"
    );
  };

  const rainLabel =
    rainMode === "heavy"
      ? t.rainModes.heavy
      : rainMode === "light"
      ? t.rainModes.light
      : t.rainModes.off;

  return (
    <section
      id="kontak"
      className="relative min-h-[100svh] md:min-h-screen w-full overflow-hidden bg-[#0D0D0F] text-white md:snap-start md:snap-always"
    >
      {/* Background Persona 5 Tokyo Skyline (HD) with Slow Atmospheric Scale */}
      <motion.img
        src={assetPath("images/p5-tokyo-skyline-hd.webp")}
        alt="Persona 5 Tokyo monochrome skyline at night"
        width={1376}
        height={768}
        loading="lazy"
        decoding="async"
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 w-full h-full object-cover object-bottom md:object-center select-none"
      />

      {/* Contrast Vignette Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,8,12,0.3) 0%, rgba(8,8,12,0.1) 45%, rgba(8,8,12,0.72) 100%)",
        }}
      />

      {/* REAL-TIME CANVAS RAIN EFFECT */}
      <RainCanvas intensity={rainMode} />

      {/* Floating Status Beacon near Tokyo Tower Spire */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="hidden md:flex flex-col items-center gap-1 absolute left-[76%] top-[21%] z-20 pointer-events-none"
      >
        <span className="font-condensed font-bold text-[10px] tracking-[0.2em] text-white drop-shadow">
          {t.beacon}
        </span>
        <div className="relative w-12 h-1 bg-[#0D0D0F] overflow-hidden">
          <motion.div
            animate={{ x: ["-30%", "30%", "-30%"] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-full w-10 bg-[#E6165A]"
          />
        </div>
      </motion.div>

      {/* HUD OVERLAY CONTENT */}
      <div className="relative z-20 mx-auto max-w-[1440px] min-h-[100svh] md:min-h-screen px-4 sm:px-6 md:px-10 pt-6 pb-24 md:pt-8 md:pb-20 flex flex-col justify-between">
        {/* Top Row: Profile HUD + Shortcut Hints */}
        <div className="flex flex-col sm:flex-row items-start justify-between gap-6">
          {/* Top-Left Profile & Availability HUD */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="space-y-3"
          >
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="w-[46px] h-[46px] sm:w-[58px] sm:h-[58px] border-2 border-white bg-[#1C1C22] overflow-hidden shrink-0">
                <img
                  src={assetPath("images/noir-portrait.webp")}
                  alt="Noir HUD Avatar"
                  width={58}
                  height={58}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>

              <Terminal className="hidden sm:block w-6 h-6 text-white/85 shrink-0" />

              <div className="min-w-0">
                <div className="bg-[#0D0D0F]/90 border border-white/75 px-2.5 py-0.5 inline-block">
                  <span className="font-condensed font-black text-[13px] sm:text-[15px] tracking-[0.12em] sm:tracking-[0.14em] whitespace-nowrap">
                    NOIR — FULLSTACK &amp; UI/UX
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-1 text-white/90">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span className="font-ui font-semibold text-[9.5px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.14em] whitespace-nowrap">
                    {t.location}
                  </span>
                </div>
              </div>
            </div>

            <p className="font-condensed font-bold text-[14px] leading-[19px] tracking-[0.14em] text-white/95 drop-shadow">
              {t.openCollabLine1}
              <br />
              {t.openCollabLine2}
            </p>
          </motion.div>

          {/* Top-Right Control Hints + Rain Toggle */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-start sm:items-end gap-2"
          >
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden md:inline-flex items-center gap-2 font-condensed font-bold text-[12px] tracking-[0.14em] hover:text-[#E6165A] transition-colors"
            >
              <span>{t.pressKey}</span>
              <kbd className="w-5 h-5 bg-white text-[#0D0D0F] font-condensed font-black text-[13px] flex items-center justify-center">
                G
              </kbd>
              <span>{t.openGithubHint}</span>
            </a>

            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden md:inline-flex items-center gap-2 font-condensed font-bold text-[12px] tracking-[0.14em] hover:text-[#E6165A] transition-colors"
            >
              <span>{t.pressKey}</span>
              <kbd className="w-5 h-5 bg-white text-[#0D0D0F] font-condensed font-black text-[13px] flex items-center justify-center">
                I
              </kbd>
              <span>{t.openIgHint}</span>
            </a>

            <button
              type="button"
              onClick={cycleRain}
              className="min-h-[44px] md:min-h-0 mt-1 inline-flex items-center gap-1.5 border border-white/75 bg-[#0D0D0F]/90 text-white px-3 py-1.5 md:px-2.5 md:py-1 font-condensed font-bold text-[11px] tracking-[0.14em] hover:border-[#E6165A] transition-colors cursor-pointer"
            >
              <CloudRain className="w-3.5 h-3.5 text-[#E6165A]" />
              {t.rainLabelPrefix}: {rainLabel}
            </button>
          </motion.div>
        </div>

        {/* Bottom Row: Sitemap Blueprint + Diamond Quick-Link Cluster */}
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-8 mt-8 md:mt-12">
          {/* Bottom-Left Contact Links & Interactive Sitemap Blueprint */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55 }}
            className="w-full md:w-auto space-y-2.5 flex flex-col items-start"
          >
            <div className="flex flex-col gap-1">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-condensed font-bold text-[11px] tracking-[0.14em] text-white/90 hover:text-[#E6165A] transition-colors"
              >
                <Link2 className="w-3 h-3" />
                GITHUB.COM/FXRIZE
              </a>
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-condensed font-bold text-[11px] tracking-[0.14em] text-white/90 hover:text-[#E6165A] transition-colors"
              >
                <Link2 className="w-3 h-3" />
                INSTAGRAM.COM/YAWNN1X_
              </a>
              <span className="inline-flex items-center gap-1.5 font-condensed font-bold text-[11px] tracking-[0.14em] text-white/80">
                <span className="w-2 h-2 rounded-full bg-[#E6165A] animate-pulse" />
                {t.readyForProjects}
              </span>
            </div>

            {/* Interactive SVG Sitemap Blueprint */}
            <div className="relative w-full max-w-[290px] aspect-[290/155] bg-[#0D0D0F]/85 border-[1.5px] border-white/70 overflow-hidden backdrop-blur-xs">
              <svg viewBox="0 0 290 155" fill="none" className="w-full h-full">
                <rect
                  x="16"
                  y="16"
                  width="84"
                  height="58"
                  stroke="#FFFFFF"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                  fill="#1C1C22"
                  fillOpacity="0.65"
                  className="cursor-pointer hover:fill-[#E6165A]/30 transition-colors"
                  onClick={() => onNavigate("beranda")}
                />
                <rect
                  x="114"
                  y="16"
                  width="96"
                  height="44"
                  stroke="#FFFFFF"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                  fill="#1C1C22"
                  fillOpacity="0.65"
                  className="cursor-pointer hover:fill-[#E6165A]/30 transition-colors"
                  onClick={() => onNavigate("proyek")}
                />
                <rect
                  x="224"
                  y="16"
                  width="50"
                  height="118"
                  stroke="#E6165A"
                  strokeOpacity="0.9"
                  strokeWidth="1.5"
                  fill="#1C1C22"
                  fillOpacity="0.85"
                  className="cursor-pointer hover:fill-[#E6165A]/30 transition-colors"
                  onClick={() => onNavigate("kontak")}
                />
                <rect
                  x="16"
                  y="88"
                  width="128"
                  height="48"
                  stroke="#FFFFFF"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                  fill="#1C1C22"
                  fillOpacity="0.65"
                />
                <rect
                  x="158"
                  y="74"
                  width="52"
                  height="62"
                  stroke="#FFFFFF"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                  fill="#1C1C22"
                  fillOpacity="0.65"
                  className="cursor-pointer hover:fill-[#E6165A]/30 transition-colors"
                  onClick={() => onNavigate("tentang")}
                />
                <path
                  d="M100 42H114M210 38H224M68 74V88M144 112H158M210 105H224"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeOpacity="0.85"
                />
                <path d="M35 124L42 110L49 124L42 120L35 124Z" fill="#FFFFFF" />
                <circle cx="162" cy="38" r="4" fill="#E6165A" />
                <circle cx="248" cy="64" r="4.5" fill="#E6165A" className="animate-ping" />
                <circle cx="248" cy="64" r="4" fill="#E6165A" />
                <circle cx="185" cy="108" r="4" fill="#E6165A" />
              </svg>

              <button
                type="button"
                onClick={() => onNavigate("beranda")}
                className="absolute left-6 top-[20px] font-condensed font-bold text-[9px] tracking-[0.14em] text-white/75 hover:text-[#E6165A] cursor-pointer"
              >
                {t.sitemap.beranda}
              </button>
              <button
                type="button"
                onClick={() => onNavigate("proyek")}
                className="absolute left-[122px] top-[20px] font-condensed font-bold text-[9px] tracking-[0.14em] text-white/75 hover:text-[#E6165A] cursor-pointer"
              >
                {t.sitemap.proyek}
              </button>
              <button
                type="button"
                onClick={() => onNavigate("tentang")}
                className="absolute left-[164px] top-[78px] font-condensed font-bold text-[9px] tracking-[0.14em] text-white/75 hover:text-[#E6165A] cursor-pointer"
              >
                {t.sitemap.tentang}
              </button>
              <button
                type="button"
                onClick={() => onNavigate("kontak")}
                className="absolute left-[229px] top-[20px] font-condensed font-bold text-[9px] tracking-[0.14em] text-[#E6165A] cursor-pointer"
              >
                {t.sitemap.kontak}
              </button>
            </div>
          </motion.div>

          {/* Bottom-Right Rotated 4-Diamond Quick-Link Cluster */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5 }}
            className="relative w-[190px] h-[190px] self-center md:self-end shrink-0"
          >
            {/* Top Diamond: Figma */}
            <motion.a
              href={PROFILE.figmaUrl}
              target="_blank"
              rel="noreferrer"
              title={t.titles.figma}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="absolute left-1/2 top-[18px] -translate-x-1/2 w-[56px] h-[56px] rotate-45 bg-[#0D0D0F]/85 border-[1.5px] border-white/80 flex items-center justify-center hover:border-[#E6165A] transition-colors"
            >
              <span className="-rotate-45 font-condensed font-black text-[13px] tracking-wider text-white">
                FIG
              </span>
            </motion.a>

            {/* Left Diamond (Crimson Active): GitHub */}
            <motion.a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              title={t.titles.github}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="absolute left-[18px] top-1/2 -translate-y-1/2 w-[56px] h-[56px] rotate-45 bg-[#990B3A]/95 border-2 border-white flex items-center justify-center shadow-[0_0_20px_rgba(230,22,90,0.45)]"
            >
              <span className="-rotate-45 text-white">
                <GitHubIcon className="w-5 h-5" />
              </span>
            </motion.a>

            {/* Right Diamond: Instagram */}
            <motion.a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              title={t.titles.instagram}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="absolute right-[18px] top-1/2 -translate-y-1/2 w-[56px] h-[56px] rotate-45 bg-[#E6E6EE]/95 border-[1.5px] border-white flex items-center justify-center text-[#0D0D0F]"
            >
              <span className="-rotate-45">
                <InstagramIcon className="w-5 h-5" />
              </span>
            </motion.a>

            {/* Bottom Diamond: Copy Handle / Contact */}
            <motion.button
              type="button"
              title={t.titles.copy}
              onClick={() => {
                navigator.clipboard?.writeText("https://github.com/Fxrize");
                showToast(t.toastCopied);
              }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="absolute left-1/2 bottom-[18px] -translate-x-1/2 w-[56px] h-[56px] rotate-45 bg-[#0D0D0F]/85 border-[1.5px] border-white/80 flex items-center justify-center hover:border-[#E6165A] transition-colors cursor-pointer"
            >
              <span className="-rotate-45 text-white">
                <Mail className="w-5 h-5" />
              </span>
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* HUD Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 border-2 border-[#E6165A] bg-[#0D0D0F] px-5 py-2 font-condensed font-bold text-[13px] tracking-[0.14em] text-white shadow-[6px_6px_0_#E6165A] whitespace-nowrap"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
