import { AnimatePresence, motion } from "framer-motion";
import { assetPath, PROJECTS, type ProjectId } from "../data/portfolio";
import { TRANSLATIONS, type Lang } from "../data/i18n";
import {
  ActionStampButton,
  BrandBadge,
  InkSplatterSvg,
  RoleSvgIcon,
  SectionHeader,
  SkillBox,
} from "./SharedUI";

interface Layer2ProjectsProps {
  selectedProjectId: ProjectId;
  onSelectProject: (id: ProjectId) => void;
  onNavigate: (sectionId: string) => void;
  lang: Lang;
}

export function Layer2Projects({
  selectedProjectId,
  onSelectProject,
  onNavigate,
  lang,
}: Layer2ProjectsProps) {
  const t = TRANSLATIONS[lang].projects;
  const mainThree = PROJECTS.slice(0, 3);
  const activeProject =
    PROJECTS.find((p) => p.id === selectedProjectId) ?? PROJECTS[1];
  const activeIndex = Math.max(
    0,
    mainThree.findIndex((p) => p.id === activeProject.id)
  );

  return (
    <section
      id="proyek"
      className="relative md:min-h-screen w-full overflow-hidden bg-[#F8F8F8] text-[#0D0D0F] border-b-2 border-[#111114]"
    >
      <InkSplatterSvg className="absolute right-8 bottom-8 w-[340px] opacity-75" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 pt-6 pb-24 md:pt-6 md:pb-20 flex flex-col justify-between md:min-h-screen">
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4">
          <BrandBadge onClick={() => onNavigate("beranda")} />
          <SectionHeader
            title={t.headerTitle}
            subtitle={t.headerSubtitle}
          />
        </div>

        {/* Main Content Split — unified from 768px (md:) upward */}
        <div className="grid grid-cols-1 md:grid-cols-[minmax(200px,29%)_1fr] xl:grid-cols-[390px_1fr] gap-5 xl:gap-8 items-end my-4 xl:my-6">
          {/* Left Hero Artwork (Noir Creative — seamless mix-blend-multiply) */}
          <div className="hidden md:flex items-end justify-center h-[520px] xl:h-[620px] overflow-hidden">
            <motion.img
              src={assetPath("images/noir-creative.webp")}
              alt="Noir Persona 5 battle axe creative ink illustration"
              width={960}
              height={1280}
              loading="lazy"
              decoding="async"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-contain object-bottom mix-blend-multiply brightness-[1.03] contrast-[1.04] select-none"
            />
          </div>

          {/* Right Project Stage & Details */}
          <div className="flex flex-col">
            {/* Mobile Compact 3-Tab Project Switcher + Single Active Featured Card */}
            <div className="sm:hidden pb-5">
              <div className="grid grid-cols-3 gap-1.5 mb-4">
                {mainThree.map((proj) => {
                  const isSelected = proj.id === activeProject.id;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => onSelectProject(proj.id)}
                      className={`min-h-[42px] px-2 py-1.5 border font-condensed font-black text-[12px] tracking-[0.12em] transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#E6165A] border-[#E6165A] text-white"
                          : "bg-white border-[#111114] text-[#0D0D0F]"
                      }`}
                    >
                      {proj.title}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="flex flex-col items-center"
                >
                  <div className="bg-[#E6165A] px-3 py-0.5 mb-0.5">
                    <span className="font-condensed font-bold text-[11px] tracking-[0.16em] text-white">
                      {activeProject.featuredLabel ? t.featuredPrimary : t.featuredDefault}
                    </span>
                  </div>
                  <div className="w-full border-[4px] border-[#E6165A] bg-[#0D0D0F] p-1.5 shadow-[0_12px_24px_rgba(230,22,90,0.2)]">
                    <div className="w-full h-[185px] overflow-hidden bg-[#1C1C22]">
                      <img
                        src={activeProject.image}
                        alt={activeProject.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="bg-[#E6165A] py-1.5 px-3 text-center mt-1.5">
                      <span className="font-serif-display font-black text-[20px] tracking-[0.1em] text-[#0D0D0F]">
                        {activeProject.title}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Tablet & Desktop 3-Card Interactive Project Carousel */}
            <div className="hidden sm:grid sm:grid-cols-3 gap-3 xl:gap-5 items-end pb-5 xl:pb-7">
              {mainThree.map((proj) => {
                const isSelected = proj.id === activeProject.id;
                return (
                  <motion.div
                    key={proj.id}
                    onClick={() => onSelectProject(proj.id)}
                    animate={{ y: isSelected ? -6 : 0, opacity: isSelected ? 1 : 0.85 }}
                    whileHover={{ y: isSelected ? -6 : -3, opacity: 1 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="cursor-pointer flex flex-col items-center"
                  >
                    <div className="h-[24px] mb-1 flex items-end justify-center">
                      {isSelected && (
                        <motion.div
                          layoutId="layer2-active-badge"
                          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                          className="bg-[#E6165A] px-3 py-0.5"
                        >
                          <span className="font-condensed font-bold text-[11px] tracking-[0.16em] text-white">
                            {proj.featuredLabel ? t.featuredPrimary : t.featuredDefault}
                          </span>
                        </motion.div>
                      )}
                    </div>

                    <div
                      className={`relative w-full p-1.5 border-2 transition-colors duration-300 ${
                        isSelected
                          ? "bg-[#0D0D0F] border-[#0D0D0F]"
                          : "bg-[#F8F8F8] border-[#111114]"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="layer2-active-frame"
                          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute -inset-[3px] border-[4px] border-[#E6165A] shadow-[0_14px_30px_rgba(230,22,90,0.22)] pointer-events-none z-10"
                        />
                      )}

                      <div className="w-full h-[175px] sm:h-[185px] overflow-hidden bg-white">
                        <img
                          src={proj.image}
                          alt={proj.title}
                          loading="lazy"
                          decoding="async"
                          className={`w-full h-full object-cover transition-transform duration-300 ease-out ${
                            isSelected ? "scale-[1.03]" : "scale-100 hover:scale-[1.03]"
                          }`}
                        />
                      </div>

                      <div className="relative mt-1.5 px-3 py-2 flex items-center justify-between overflow-hidden">
                        {isSelected && (
                          <motion.span
                            layoutId="layer2-active-caption"
                            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute inset-0 bg-[#E6165A]"
                          />
                        )}
                        <span
                          className={`relative z-10 font-condensed font-black text-[18px] tracking-[0.1em] transition-colors duration-300 ${
                            isSelected ? "text-white" : "text-[#0D0D0F]"
                          }`}
                        >
                          {proj.title}
                        </span>
                        <span
                          className={`relative z-10 font-ui font-semibold text-[9px] tracking-[0.12em] transition-colors duration-300 ${
                            isSelected ? "text-white/85" : "text-[#6E6E78]"
                          }`}
                        >
                          {proj.tag}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Full-Width Animated Divider with Gliding Crimson Track */}
            <div className="relative h-[3px] w-full bg-[#111114]/20 overflow-hidden">
              <motion.div
                animate={{ left: `${(activeIndex / mainThree.length) * 100}%` }}
                style={{ width: `${100 / mainThree.length}%` }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-0 bottom-0 bg-[#E6165A]"
              />
            </div>

            {/* Bottom Briefing & Tech Stack Row */}
            <div className="pt-6 md:pt-7 flex flex-col md:flex-row items-stretch md:items-end justify-between gap-6 md:gap-8">
              <div className="max-w-[540px]">
                <div className="flex items-center gap-3">
                  <div className="bg-[#0D0D0F] px-3 py-1">
                    <span className="font-serif-display font-black text-[17px] tracking-[0.12em] text-white">
                      {t.projectScale}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3].map((lvl) => (
                      <motion.span
                        key={lvl}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ delay: lvl * 0.08 }}
                        className={`w-[18px] h-[22px] border-[1.5px] border-[#111114] transition-colors duration-300 ${
                          lvl <= activeProject.scale ? "bg-[#0D0D0F]" : "bg-[#D4D4DC]"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-4"
                  >
                    <p className="font-condensed font-bold text-[12px] tracking-[0.16em] text-[#E6165A] mb-1">
                      {activeProject.title} — {activeProject.tag}
                    </p>
                    <p className="font-ui text-[13px] leading-[21px] text-[#6E6E78]">
                      {t.descriptions[activeProject.id]}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Stack Role Boxes & BUKA REPO CTA */}
              <div className="w-full md:w-auto flex flex-col sm:flex-row md:flex-col items-start sm:items-end md:items-end justify-between gap-5 md:gap-6">
                <div className="flex items-center gap-3">
                  <SkillBox caption="FRONTEND" active={activeProject.roles.frontend && !activeProject.roles.uiux}>
                    <RoleSvgIcon role="frontend" />
                  </SkillBox>
                  <SkillBox caption="BACKEND" active={activeProject.roles.backend && !activeProject.roles.frontend}>
                    <RoleSvgIcon role="backend" />
                  </SkillBox>
                  <SkillBox caption="UI/UX" active={activeProject.roles.uiux}>
                    <RoleSvgIcon role="uiux" />
                  </SkillBox>
                </div>

                <div className="self-end sm:self-auto md:self-end">
                  <ActionStampButton
                    echo={t.openRepo}
                    label={t.openRepo}
                    href={activeProject.repoUrl}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
