'use client';

import { motion } from 'framer-motion';

interface SectionTitleProps {
  hindiLabel?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export default function SectionTitle({
  hindiLabel,
  title,
  subtitle,
  centered = true,
  className = '',
}: SectionTitleProps) {
  const align = centered ? 'text-center items-center' : 'text-left items-start';

  return (
    <motion.div
      className={`flex flex-col gap-2 ${align} ${className}`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {hindiLabel && (
        <span
          className="font-devanagari text-xs tracking-[0.22em] uppercase text-cream/40"
          style={{ fontFamily: 'var(--font-devanagari)' }}
        >
          {hindiLabel}
        </span>
      )}

      <h2
        className="font-teko font-bold text-mustard leading-none"
        style={{
          fontFamily: 'var(--font-teko)',
          fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
          letterSpacing: '0.02em',
        }}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className="font-hind text-base text-cream/60 mt-1 max-w-xl"
          style={{ fontFamily: 'var(--font-hind)' }}
        >
          {subtitle}
        </p>
      )}

      {/* Diamond divider */}
      <div className="mt-3 flex items-center gap-2">
        <div className="h-px w-12 bg-mustard/40" />
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <rect x="6" y="0" width="8.485" height="8.485" transform="rotate(45 6 0)" fill="none" stroke="#E8B923" strokeWidth="1.2" strokeOpacity="0.6" />
        </svg>
        <div className="h-px w-12 bg-mustard/40" />
      </div>
    </motion.div>
  );
}
