'use client';

import { motion } from 'framer-motion';

interface FoodCardProps {
  emoji: string;
  title: string;
  description: string;
  index?: number;
}

export default function FoodCard({ emoji, title, description, index = 0 }: FoodCardProps) {
  return (
    <motion.div
      className="relative flex flex-col overflow-hidden cursor-pointer"
      style={{
        width: '100%',
        minHeight: 300,
        background: 'linear-gradient(135deg, #1A1208 0%, #2A1A08 100%)',
        border: '1px solid rgba(232, 185, 35, 0.22)',
        borderRadius: '2px',
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        y: -6,
        borderColor: 'rgba(232, 185, 35, 0.85)',
        boxShadow: '0 12px 40px rgba(232,185,35,0.18), 0 0 0 0 transparent',
      }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Top emoji area */}
      <div
        className="flex items-center justify-center flex-1 relative"
        style={{ minHeight: 160 }}
      >
        {/* Radial glow behind emoji */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at center, rgba(232,185,35,0.08) 0%, transparent 70%)',
          }}
        />
        <motion.span
          style={{ fontSize: '4.5rem', lineHeight: 1, position: 'relative', zIndex: 1 }}
          whileHover={{ scale: 1.15 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          {emoji}
        </motion.span>
      </div>

      {/* Thin mustard divider */}
      <div style={{ height: 1, background: 'rgba(232,185,35,0.3)', margin: '0 1rem' }} />

      {/* Text area */}
      <div className="p-5 pt-4">
        <h3
          className="text-mustard font-bold mb-2 leading-tight"
          style={{ fontFamily: 'var(--font-teko)', fontSize: '1.4rem' }}
        >
          {title}
        </h3>
        <p
          className="text-cream/55 text-sm leading-relaxed"
          style={{ fontFamily: 'var(--font-hind)' }}
        >
          {description}
        </p>
        <div className="mt-4">
          <span
            className="text-rustic-red text-sm transition-colors hover:text-mustard"
            style={{ fontFamily: 'var(--font-hind)' }}
          >
            Dekhein →
          </span>
        </div>
      </div>
    </motion.div>
  );
}
