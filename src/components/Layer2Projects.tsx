import { AnimatePresence, motion } from "framer-motion";
import { assetPath, PROJECTS, type ProjectId } from "../data/portfolio";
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
}

export function Layer2Projects({
  selectedProjectId,
  onSelectProject,
  onNavigate,
}: Layer2ProjectsProps) {
  const mainThree = PROJECTS.slice(0, 3);
  const activeProject =
    PROJECTS.find((p) => p.id === selectedProjectId) ?? PROJECTS[1];

  return (
    <section
      id="proyek"
      className="relative md:min-h-screen w-full overflow-hidden bg-[#F8F8F8] text-[#0D0D0F] border-b-2 border-[#111114]"
    >
      <InkSplatterSvg className="absolute right-8 bottom-8 w-[340px] opacity-75" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 pt-6 pb-16 md:py-6 flex flex-col justify-between md:min-h-screen">
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4">
          <BrandBadge onClick={() => onNavigate("beranda")} />
          <SectionHeader
            title="KARYA PILIHAN"
            subtitle={"PROYEK & EKSPERIMEN TERBAIK\nDI GITHUB @FXRIZE."}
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
              whileHover={{ scale: 1.03 }}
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
                      {activeProject.featuredLabel ?? "PROYEK PILIHAN"}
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
            <div className="hidden sm:grid sm:grid-cols-3 gap-3 xl:gap-5 items-center pb-5 xl:pb-7">
              {mainThree.map((proj) => {
                const isSelected = proj.id === activeProject.id;
                return (
                  <motion.div
                    key={proj.id}
                    layout
                    onClick={() => onSelectProject(proj.id)}
                    whileHover={{ y: -6 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 320, damping: 26 }}
                    className="cursor-pointer flex flex-col items-center"
                  >
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-[#E6165A] px-3 py-0.5 mb-0.5"
                      >
                        <span className="font-condensed font-bold text-[11px] tracking-[0.16em] text-white">
                          PROYEK UNGGULAN
                        </span>
                      </motion.div>
                    )}

                    <div
                      className={`w-full overflow-hidden transition-all ${
                        isSelected
                          ? "border-[5px] border-[#E6165A] bg-[#0D0D0F] p-1.5 shadow-[0_14px_30px_rgba(230,22,90,0.22)]"
                          : "border-2 border-[#111114] bg-[#F8F8F8]"
                      }`}
                    >
                      <div
                        className={`w-full overflow-hidden bg-[#1C1C22] ${
                          isSelected ? "h-[190px] sm:h-[195px]" : "h-[160px] sm:h-[155px]"
                        }`}
                      >
                        <img
                          src={proj.image}
                          alt={proj.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      {isSelected ? (
                        <div className="bg-[#E6165A] py-1.5 px-3 text-center mt-1.5">
                          <span className="font-serif-display font-black text-[22px] tracking-[0.1em] text-[#0D0D0F]">
                            {proj.title}
                          </span>
                        </div>
                      ) : (
                        <div className="relative px-3 py-2 flex items-center justify-between bg-[#F8F8F8]">
                          <span className="absolute top-0 left-0 w-20 h-[3px] bg-[#E6165A]" />
                          <span className="font-condensed font-black text-[18px] tracking-[0.1em] text-[#0D0D0F]">
                            {proj.title}
                          </span>
                          <span className="font-ui font-semibold text-[9px] tracking-[0.12em] text-[#6E6E78]">
                            {proj.tag}
                          </span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Full-Width Animated 2px Ink Divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{ originX: 0 }}
              className="h-[2px] w-full bg-[#111114]"
            />

            {/* Bottom Briefing & Tech Stack Row */}
            <div className="pt-6 md:pt-7 flex flex-col md:flex-row items-stretch md:items-end justify-between gap-6 md:gap-8">
              <div className="max-w-[540px]">
                <div className="flex items-center gap-3">
                  <div className="bg-[#0D0D0F] px-3 py-1">
                    <span className="font-serif-display font-black text-[17px] tracking-[0.12em] text-white">
                      SKALA PROYEK
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3].map((lvl) => (
                      <motion.span
                        key={lvl}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ delay: lvl * 0.08 }}
                        className={`w-[18px] h-[22px] border-[1.5px] border-[#111114] ${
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
                    transition={{ duration: 0.28 }}
                    className="mt-4"
                  >
                    <p className="font-condensed font-bold text-[12px] tracking-[0.16em] text-[#E6165A] mb-1">
                      {activeProject.title} — {activeProject.tag}
                    </p>
                    <p className="font-ui text-[13px] leading-[21px] text-[#6E6E78]">
                      {activeProject.description}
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
                    echo="BUKA REPO"
                    label="BUKA REPO"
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
