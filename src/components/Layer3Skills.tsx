import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import {
  assetPath,
  PROFILE,
  SIDEBAR_TABS,
  SKILLS,
  type SidebarTabId,
  type SkillId,
} from "../data/portfolio";
import {
  ActionStampButton,
  AnimatedCounter,
  BrandBadge,
  InkSplatterSvg,
  SectionHeader,
  SkillBox,
  SkillSvgIcon,
} from "./SharedUI";

export function Layer3Skills({ onNavigate }: { onNavigate: (id: string) => void }) {
  const [activeTab, setActiveTab] = useState<SidebarTabId>("keahlian");
  const [activeSkill, setActiveSkill] = useState<SkillId>("react");
  const [cvOpen, setCvOpen] = useState(false);

  const selectedTabObj =
    SIDEBAR_TABS.find((t) => t.id === activeTab) ?? SIDEBAR_TABS[2];
  const selectedSkillObj =
    SKILLS.find((s) => s.id === activeSkill) ?? SKILLS[2];

  return (
    <section
      id="tentang"
      className="relative md:min-h-screen w-full overflow-hidden bg-[#F8F8F8] text-[#0D0D0F] border-b-2 border-[#111114]"
    >
      <InkSplatterSvg className="absolute right-8 bottom-8 w-[340px] opacity-75" />

      <div className="relative mx-auto max-w-[1440px] md:min-h-screen grid grid-cols-1 md:grid-cols-[118px_26px_minmax(210px,27%)_1fr] xl:grid-cols-[158px_38px_370px_1fr]">
        {/* FAR-LEFT COLUMN: BrandBadge + N-01 + Vertical Sidebar */}
        <div className="relative z-20 flex flex-row md:flex-col justify-between items-center md:items-start px-4 xl:px-6 py-4 md:py-6 bg-[#F8F8F8] md:bg-transparent">
          <BrandBadge onClick={() => onNavigate("beranda")} />

          {/* Floating N-01 Badge (Single-line, visible on mobile & desktop) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center whitespace-nowrap shrink-0 border-2 border-[#111114] bg-[#F8F8F8] px-2.5 xl:px-3.5 py-1 md:py-1.5 shadow-[4px_4px_0_#0D0D0F] md:shadow-[5px_5px_0_#0D0D0F] md:translate-x-1 xl:translate-x-3"
          >
            <span className="font-serif-display font-black text-[20px] md:text-[22px] xl:text-[32px] leading-none tracking-wider text-[#0D0D0F] whitespace-nowrap">
              N-01
            </span>
          </motion.div>

          <div className="hidden md:flex flex-col gap-2.5 w-full">
            {SIDEBAR_TABS.map((tab) => {
              const isAct = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className="relative text-left px-2.5 py-1 cursor-pointer focus:outline-none group"
                >
                  {isAct && (
                    <motion.span
                      layoutId="layer3-sidebar-pill"
                      className="absolute inset-0 bg-[#E6165A]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span
                    className={`relative z-10 font-condensed font-black text-[12px] tracking-[0.12em] transition-colors ${
                      isAct
                        ? "text-white"
                        : "text-[#0D0D0F] group-hover:text-[#E6165A]"
                    }`}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* VERTICAL CRIMSON RIBBON — Seamless Infinite Marquee */}
        <div className="hidden md:flex relative bg-[#E6165A] text-white overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-max flex flex-col items-center animate-marquee-up">
            {[0, 1].map((track) => (
              <div key={track} className="flex flex-col items-center shrink-0">
                {Array.from({ length: 12 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="py-4 font-ui font-bold text-[9px] xl:text-[10px] tracking-[0.28em] uppercase whitespace-nowrap"
                    style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                  >
                    KEEP OUT •
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* HERO CHARACTER BLOCK (Noir Teacup Portrait) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative bg-[#0D0D0F] h-[300px] sm:h-[380px] md:h-auto md:min-h-screen overflow-hidden flex items-end justify-center"
        >
          <motion.img
            src={assetPath("images/noir-portrait.webp")}
            alt="Noir Persona 5 monochrome portrait holding teacup"
            width={960}
            height={1280}
            loading="lazy"
            decoding="async"
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full object-cover object-top select-none"
          />
        </motion.div>

        {/* MOBILE HORIZONTAL KEEP OUT MARQUEE */}
        <div className="flex md:hidden relative w-full bg-[#E6165A] text-white overflow-hidden py-1.5">
          <div className="w-max flex items-center animate-marquee-left">
            {[0, 1].map((track) => (
              <div key={track} className="flex items-center shrink-0">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="px-3 font-ui font-bold text-[9px] tracking-[0.26em] uppercase whitespace-nowrap"
                  >
                    KEEP OUT •
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT PANEL: Top Nav + Dark Stats Banner + Crimson Slash + 5 Skills */}
        <div className="flex flex-col justify-between md:min-h-screen">
          {/* Top Navigation & Header */}
          <div className="flex flex-wrap items-start justify-between gap-4 px-4 md:px-10 py-4 md:py-6">
            <nav className="hidden md:flex items-center gap-6 md:gap-8 pt-2">
              {[
                { label: "BERANDA", id: "beranda", active: false },
                { label: "TENTANG & SKILL", id: "tentang", active: true },
                { label: "PROYEK", id: "proyek", active: false },
                { label: "KONTAK", id: "kontak", active: false },
              ].map((nav) => (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => onNavigate(nav.id)}
                  className="flex flex-col items-start cursor-pointer group focus:outline-none"
                >
                  <span
                    className={`font-condensed text-[14px] tracking-[0.14em] transition-colors ${
                      nav.active
                        ? "font-black text-[#0D0D0F]"
                        : "font-bold text-[#6E6E78] group-hover:text-[#0D0D0F]"
                    }`}
                  >
                    {nav.label}
                  </span>
                  {nav.active && <span className="mt-1 h-[2px] w-full bg-[#E6165A]" />}
                </button>
              ))}
            </nav>

            <div className="ml-auto">
              <SectionHeader
                title="PROFIL & SKILL"
                subtitle={"MAHASISWA COMPUTER SCIENCE\n& FULLSTACK DEVELOPER."}
              />
            </div>
          </div>

          {/* Mobile 2x2 CV Tab Grid (Zero Horizontal Scrollbar) */}
          <div className="grid grid-cols-2 md:hidden gap-2 px-4 pb-3">
            {SIDEBAR_TABS.map((tab) => {
              const isAct = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[42px] px-2.5 py-1.5 border font-condensed font-black text-[11px] tracking-[0.12em] whitespace-nowrap text-center transition-colors cursor-pointer ${
                    isAct
                      ? "bg-[#E6165A] border-[#E6165A] text-white"
                      : "bg-white border-[#111114] text-[#0D0D0F]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Dark CV Profile & Key Metrics Banner + Crimson Slash */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#0D0D0F] text-white px-5 xl:px-10 py-6 xl:py-7 flex flex-col gap-5"
            >
              {/* Top CV Header Row inside Dark Banner */}
              <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b border-white/15 pb-4">
                <div>
                  <span className="inline-block bg-[#E6165A] px-2.5 py-0.5 font-condensed font-bold text-[11px] tracking-[0.16em] text-white">
                    RINGKASAN CV • {selectedTabObj.label}
                  </span>
                  <h3 className="font-serif-display font-black text-[22px] xl:text-[26px] tracking-wider text-white mt-1.5">
                    NOIR — FULLSTACK &amp; UI/UX
                  </h3>
                  <p className="font-ui text-[11px] text-white/65 mt-0.5">
                    Computer Science • Tersedia untuk Magang, Freelance &amp; Kerja
                  </p>
                </div>

                <AnimatePresence mode="wait">
                  <motion.p
                    key={selectedTabObj.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 0.88, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="max-w-[320px] font-ui font-medium text-[10.5px] leading-[16px] tracking-wide text-white"
                  >
                    {selectedTabObj.copy}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* 3-Metric Professional CV Grid */}
              <div className="grid grid-cols-3 divide-x divide-white/15">
                <div className="pr-2 sm:pr-3 xl:pr-6">
                  <div className="font-condensed font-black text-[24px] sm:text-[34px] xl:text-[44px] leading-none text-white">
                    <AnimatedCounter target={10} />
                  </div>
                  <p className="font-condensed font-bold text-[9.5px] sm:text-[11px] xl:text-[12px] tracking-[0.1em] sm:tracking-[0.14em] text-[#E6165A] mt-1">
                    REPOSITORI PUBLIK
                  </p>
                  <p className="font-ui text-[9px] sm:text-[10px] text-white/60 mt-0.5">
                    GitHub @Fxrize
                  </p>
                </div>

                <div className="px-2 sm:px-3 xl:px-6">
                  <div className="font-condensed font-black text-[24px] sm:text-[34px] xl:text-[44px] leading-none text-white">
                    <AnimatedCounter target={86} suffix="+" />
                  </div>
                  <p className="font-condensed font-bold text-[9.5px] sm:text-[11px] xl:text-[12px] tracking-[0.1em] sm:tracking-[0.14em] text-[#E6165A] mt-1">
                    KONTRIBUSI / TAHUN
                  </p>
                  <p className="font-ui text-[9px] sm:text-[10px] text-white/60 mt-0.5">
                    Komitmen Kode Aktif
                  </p>
                </div>

                <div className="pl-2 sm:pl-3 xl:pl-6">
                  <div className="font-condensed font-black text-[24px] sm:text-[34px] xl:text-[44px] leading-none text-white">
                    <AnimatedCounter target={3} />
                  </div>
                  <p className="font-condensed font-bold text-[9.5px] sm:text-[11px] xl:text-[12px] tracking-[0.1em] sm:tracking-[0.14em] text-[#E6165A] mt-1">
                    PROYEK PRODUKSI
                  </p>
                  <p className="font-ui text-[9px] sm:text-[10px] text-white/60 mt-0.5">
                    Next.js • Web3 • Java
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Sweeping Crimson Slash Bar */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{ originX: 0 }}
              className="h-7 xl:h-8 w-full bg-[#E6165A]"
            />
          </div>

          {/* Bottom Interactive Skills & CV CTA */}
          <div className="px-4 md:px-10 pt-5 pb-20 md:pt-6 md:pb-20 flex flex-col gap-5 md:gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#111114]/15 pb-4">
              <div>
                <h3 className="font-serif-display font-black text-[19px] xl:text-[21px] tracking-[0.08em] text-[#0D0D0F]">
                  NOIR — COMPUTER SCIENCE
                </h3>
                <p className="font-condensed font-bold text-[11px] tracking-[0.16em] text-[#6E6E78] mt-0.5">
                  INDONESIA • TERSEDIA UNTUK KOLABORASI &amp; REKRUTMEN
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {["UI/UX DESIGN", "FRONTEND", "BACKEND & FULLSTACK"].map((role) => (
                  <span
                    key={role}
                    className="border border-[#111114] bg-white px-2.5 py-0.5 font-condensed font-bold text-[11px] tracking-[0.12em] text-[#0D0D0F]"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col xl:flex-row items-start xl:items-end justify-between gap-6">
              <div className="space-y-4 w-full xl:w-auto">
                <div className="grid grid-cols-5 sm:flex sm:flex-wrap items-start gap-2 sm:gap-3.5 xl:gap-4">
                  {SKILLS.map((sk) => (
                    <SkillBox
                      key={sk.id}
                      caption={sk.name}
                      active={sk.id === activeSkill}
                      layoutGroupId="layer3-skill-active"
                      onClick={() => setActiveSkill(sk.id)}
                    >
                      <SkillSvgIcon id={sk.id} />
                    </SkillBox>
                  ))}
                </div>

                {/* Selected Skill Detail Strip */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedSkillObj.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="max-w-[540px] border-l-[3px] border-[#E6165A] pl-3"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-condensed font-black text-[13px] tracking-[0.14em] text-[#0D0D0F]">
                        {selectedSkillObj.name} — {selectedSkillObj.focus}
                      </span>
                      <span className="bg-[#0D0D0F] text-white px-2 py-0.5 font-condensed font-bold text-[10px] tracking-[0.14em]">
                        {selectedSkillObj.tier}
                      </span>
                    </div>
                    <p className="font-ui text-[12px] leading-[18px] text-[#6E6E78] mt-1">
                      {selectedSkillObj.summary}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="self-end">
                <ActionStampButton
                  echo="UNDUH CV"
                  label="UNDUH CV"
                  onClick={() => setCvOpen(true)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Brutalist CV Summary Modal */}
      <AnimatePresence>
        {cvOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCvOpen(false)}
            className="fixed inset-0 z-50 bg-[#0D0D0F]/80 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg max-h-[85svh] overflow-y-auto bg-[#F8F8F8] border-[3px] border-[#111114] shadow-[10px_10px_0_#E6165A] p-5 sm:p-6"
            >
              <div className="flex items-start justify-between border-b-2 border-[#111114] pb-3">
                <div>
                  <span className="bg-[#E6165A] text-white font-condensed font-bold text-[11px] tracking-[0.16em] px-2 py-0.5">
                    CURRICULUM VITAE
                  </span>
                  <h4 className="font-serif-display font-black text-[28px] mt-1 text-[#0D0D0F]">
                    NOIR ({PROFILE.handle})
                  </h4>
                  <p className="font-ui text-[12px] text-[#6E6E78]">
                    Computer Science • UI/UX Designer &amp; Fullstack Developer
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCvOpen(false)}
                  aria-label="Tutup CV"
                  className="p-1.5 border-2 border-[#111114] hover:bg-[#0D0D0F] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 space-y-3 font-ui text-[12.5px] text-[#0D0D0F]">
                <p className="italic text-[#6E6E78]">"{PROFILE.tagline}"</p>
                <div>
                  <p className="font-condensed font-black text-[13px] tracking-wider uppercase text-[#E6165A]">
                    Stack Utama
                  </p>
                  <p>Node.js, TypeScript, React, Next.js, Figma, Tailwind CSS, Java Spring Boot, Solidity</p>
                </div>
                <div>
                  <p className="font-condensed font-black text-[13px] tracking-wider uppercase text-[#E6165A]">
                    Proyek Unggulan
                  </p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>
                      <strong>Hobby-Kit</strong> — E-commerce katalog starter kit Next.js + Supabase + Midtrans + Chatbot.
                    </li>
                    <li>
                      <strong>Aloka</strong> — Platform distribusi bantuan pendidikan berbasis Web3 &amp; Solidity.
                    </li>
                    <li>
                      <strong>Presensiku</strong> — Sistem presensi karyawan Java 27 + Spring Boot + Thymeleaf.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="border-2 border-[#111114] bg-[#0D0D0F] text-white font-condensed font-bold text-[13px] tracking-widest px-4 py-2 hover:bg-[#E6165A] hover:border-[#E6165A] transition-colors"
                >
                  BUKA PROFIL GITHUB
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
