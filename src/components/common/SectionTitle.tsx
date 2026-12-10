import React from "react";
import { motion } from "framer-motion";

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  center?: boolean;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ eyebrow, title, subtitle, centered, center = false }) => {
  const isCentered = centered ?? center;
  return (
    <motion.div
      className={`mb-10 ${isCentered ? "text-center" : "text-left"}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {eyebrow && (
        <span className="mb-3 inline-block font-mono text-[11px] tracking-[0.16em] uppercase text-cyan">
          {eyebrow}
        </span>
      )}
      <h2 className="mb-4 font-display text-[clamp(2rem,4vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.04em]">
        <span className="grad-text">{title}</span>
      </h2>
      {subtitle && (
        <p
          className={`text-dim max-w-[42rem] text-base leading-relaxed ${
            isCentered ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionTitle;