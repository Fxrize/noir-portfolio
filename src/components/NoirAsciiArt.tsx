import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  NOIR_ASCII_ART,
  NOIR_ASCII_COLS,
  NOIR_ASCII_ROWS,
} from "../data/noirAscii";

export function NoirAsciiArt() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fontSize, setFontSize] = useState(6.2);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const { clientWidth, clientHeight } = el;
      if (!clientWidth || !clientHeight) return;
      const byWidth = clientWidth / (NOIR_ASCII_COLS * 0.61);
      const byHeight = clientHeight / (NOIR_ASCII_ROWS * 1.05);
      const next = Math.max(3.6, Math.min(8.5, Math.min(byWidth, byHeight)));
      setFontSize(next);
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      role="img"
      aria-label="Noir Persona 5 battle axe ASCII art"
      className="w-full h-full flex items-center justify-center overflow-hidden"
    >
      <pre
        style={{ fontSize: `${fontSize}px` }}
        className="font-mono whitespace-pre leading-[1.04] tracking-[0.02em] font-semibold text-[#0D0D0F] select-text"
      >
        {NOIR_ASCII_ART}
      </pre>
    </motion.div>
  );
}
