import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { SkillId } from "../data/portfolio";

export function InkSplatterSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 220"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M18 180C45 140 90 155 120 120C145 90 190 95 225 60C250 35 300 45 340 15"
        stroke="#0D0D0F"
        strokeWidth="2"
        strokeDasharray="4 6"
        opacity="0.22"
      />
      <circle cx="48" cy="142" r="5" fill="#0D0D0F" opacity="0.18" />
      <circle cx="96" cy="92" r="2.5" fill="#0D0D0F" opacity="0.24" />
      <circle cx="155" cy="165" r="7" fill="#0D0D0F" opacity="0.12" />
      <circle cx="240" cy="110" r="3" fill="#0D0D0F" opacity="0.25" />
      <circle cx="290" cy="48" r="9" fill="#0D0D0F" opacity="0.14" />
    </svg>
  );
}

export function GitHubIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21.5c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

export function InstagramIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function SkillSvgIcon({ id, className = "w-7 h-7" }: { id: SkillId; className?: string }) {
  switch (id) {
    case "nodejs":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M16 4L26.5 10V22L16 28L5.5 22V10L16 4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M12.5 20V12L19.5 20V12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="5" width="22" height="22" rx="2" stroke="currentColor" strokeWidth="2" />
          <path
            d="M9 14H15M12 14V23M22.5 15.2C21.8 14.3 20.6 14 19.5 14C17.8 14 17 15 17 16C17 17.5 18.5 18 20.2 18.5C21.8 19 22.8 19.6 22.8 21C22.8 22.3 21.5 23 19.8 23C18.3 23 17.2 22.4 16.5 21.6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="2.3" fill="#E6165A" />
          <ellipse cx="16" cy="16" rx="11.5" ry="4.5" stroke="currentColor" strokeWidth="1.7" />
          <ellipse cx="16" cy="16" rx="11.5" ry="4.5" transform="rotate(60 16 16)" stroke="currentColor" strokeWidth="1.7" />
          <ellipse cx="16" cy="16" rx="11.5" ry="4.5" transform="rotate(120 16 16)" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="2" />
          <path d="M11.5 21.5V11L22.5 24.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20.5 11V17.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "figma":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M13 6H16V12.5H13C11.2 12.5 9.8 11 9.8 9.25C9.8 7.5 11.2 6 13 6Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M16 6H19C20.8 6 22.2 7.5 22.2 9.25C22.2 11 20.8 12.5 19 12.5H16V6Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M13 12.5H16V19H13C11.2 19 9.8 17.5 9.8 15.75C9.8 14 11.2 12.5 13 12.5Z" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="19" cy="15.75" r="3.2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M13 19H16V22.5C16 24.3 14.5 25.8 12.8 25.8C11.1 25.8 9.8 24.4 9.8 22.7C9.8 20.7 11.2 19 13 19Z" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
  }
}

export function RoleSvgIcon({ role, className = "w-7 h-7" }: { role: "frontend" | "backend" | "uiux"; className?: string }) {
  if (role === "frontend") {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <rect x="4" y="6" width="24" height="20" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M4 11H28M12 16L9 18.5L12 21M20 16L23 18.5L20 21M17 15L15 22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (role === "backend") {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <rect x="5" y="6" width="22" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
        <rect x="5" y="13" width="22" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
        <rect x="5" y="20" width="22" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="9" cy="9" r="1" fill="currentColor" />
        <circle cx="9" cy="16" r="1" fill="currentColor" />
        <circle cx="9" cy="23" r="1" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M16 5L24 14L19.5 25H12.5L8 14L16 5Z" stroke="#E6165A" strokeWidth="2" strokeLinejoin="round" />
      <path d="M16 5V15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="16" cy="16.5" r="2" fill="currentColor" />
    </svg>
  );
}

export function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 900;
    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function StatPill({
  label,
  value,
  suffix = "",
}: {
  label: string;
  value: number | string;
  suffix?: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="inline-flex items-center gap-1.5 select-none"
    >
      <span className="font-condensed font-bold text-[13px] tracking-wider text-[#0D0D0F]">{label}</span>
      <span className="bg-[#0D0D0F] text-white font-condensed font-extrabold text-[13px] px-2 py-0.5 leading-none">
        {typeof value === "number" ? (
          <AnimatedCounter target={value} suffix={suffix} />
        ) : (
          value
        )}
      </span>
    </motion.div>
  );
}

export function BrandBadge({ onClick }: { onClick?: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.04, x: 2 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="flex flex-col items-start text-left cursor-pointer group focus:outline-none"
    >
      <span className="font-serif-display font-black text-[11px] leading-none text-[#0D0D0F]/35 tracking-wider -mb-1 group-hover:text-[#E6165A]/70 transition-colors">
        NOIR
      </span>
      <span className="bg-[#F8F8F8] border-2 border-[#111114] px-3 py-0.5 font-serif-display font-black text-[20px] leading-tight text-[#0D0D0F] group-hover:bg-[#0D0D0F] group-hover:text-white transition-colors">
        NOIR
      </span>
    </motion.button>
  );
}

export function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-end text-right"
    >
      <h2 className="font-serif-display font-black text-[20px] sm:text-[24px] md:text-[28px] leading-tight text-[#0D0D0F] tracking-wide">
        {title}
      </h2>
      <p className="font-ui font-medium text-[9px] leading-[12px] text-[#6E6E78] uppercase whitespace-pre-line mt-0.5">
        {subtitle}
      </p>
    </motion.div>
  );
}

interface ActionStampButtonProps {
  echo: string;
  label: string;
  onClick?: () => void;
  href?: string;
}

export function ActionStampButton({ echo, label, onClick, href }: ActionStampButtonProps) {
  const inner = (
    <motion.div
      whileHover={{ scale: 1.04, y: -2 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="inline-flex flex-col items-end cursor-pointer group select-none"
    >
      <span className="font-serif-display font-bold text-[12px] leading-none text-[#0D0D0F]/35 -mb-1.5 pr-1 group-hover:text-[#E6165A] group-hover:-translate-x-1 transition-all whitespace-nowrap">
        {echo}
      </span>
      <span className="relative inline-flex items-center justify-center min-h-[44px] md:min-h-0 bg-[#F8F8F8] border-2 border-[#111114] px-3.5 py-1 font-serif-display font-black text-[18px] sm:text-[22px] md:text-[24px] leading-tight text-[#0D0D0F] group-hover:bg-[#0D0D0F] group-hover:text-white group-hover:border-[#E6165A] transition-colors shadow-[4px_4px_0_rgba(13,13,15,0.12)] group-hover:shadow-[5px_5px_0_#E6165A] whitespace-nowrap">
        {label}
      </span>
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className="inline-block">
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className="inline-block focus:outline-none">
      {inner}
    </button>
  );
}

export function SkillBox({
  caption,
  active = false,
  onClick,
  layoutGroupId,
  children,
}: {
  caption: string;
  active?: boolean;
  onClick?: () => void;
  layoutGroupId?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="relative flex flex-col items-center gap-1.5 cursor-pointer group focus:outline-none"
    >
      <div
        className={`relative w-[52px] h-[52px] sm:w-[58px] sm:h-[58px] flex items-center justify-center bg-[#0D0D0F] text-white transition-colors ${
          active ? "border-[3px] border-[#E6165A]" : "border-2 border-[#111114] group-hover:border-[#E6165A]/70"
        }`}
      >
        {active && layoutGroupId && (
          <motion.span
            layoutId={layoutGroupId}
            className="absolute -inset-[3px] border-[3px] border-[#E6165A] pointer-events-none"
            transition={{ duration: 0.18, ease: "easeOut" }}
          />
        )}
        <span className="group-hover:scale-110 transition-transform duration-200">{children}</span>
      </div>
      <span
        className={`font-condensed font-bold text-[10px] tracking-wider transition-colors ${
          active ? "text-[#E6165A]" : "text-[#0D0D0F] group-hover:text-[#E6165A]"
        }`}
      >
        {caption}
      </span>
    </motion.button>
  );
}
