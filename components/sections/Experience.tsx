'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '@/components/ui/SectionTitle';
import DividerPattern from '@/components/ui/DividerPattern';

const BULB_COUNT = 20;
const PARTICLE_COUNT = 30;

const pillars = [
  {
    icon: '🔥',
    title: 'Tandoor ki Aag',
    desc: 'Hand-pressed, flame-kissed, fresh every minute. The tandoor never sleeps.',
  },
  {
    icon: '🫙',
    title: 'Desi Ghee',
    desc: 'No shortcuts. No compromise. Pure desi ghee in every dish, always.',
  },
  {
    icon: '🌿',
    title: 'Zero Colour',
    desc: 'Real spices, real flavour, real food. Zero artificial colour. Period.',
  },
];

export default function Experience() {
  const bulbs = useMemo(() =>
    Array.from({ length: BULB_COUNT }, (_, i) => ({
      sag: Math.sin((i / (BULB_COUNT - 1)) * Math.PI) * 30,
      delay: Math.random() * 3,
      duration: 1 + Math.random() * 2.5,
    })), []
  );

  const particles = useMemo(() =>
    Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      x: Math.random() * 100,
      size: 1 + Math.random() * 2,
      duration: 3 + Math.random() * 4,
      delay: Math.random() * 6,
      color: i % 3 === 0 ? '#E8B923' : i % 3 === 1 ? '#E07B2A' : '#F5CE5A',
    })), []
  );

  return (
    <section
      id="experience"
      style={{
        background: '#0A0800',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Cracked mud texture overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Cpath d='M0 40 Q20 10 40 40 Q60 70 80 40' stroke='rgba(90,46,12,0.08)' fill='none' strokeWidth='1'/%3E%3Cpath d='M40 0 Q10 20 40 40 Q70 60 40 80' stroke='rgba(90,46,12,0.06)' fill='none' strokeWidth='1'/%3E%3C/svg%3E")`,
        opacity: 0.6,
        pointerEvents: 'none',
      }} />

      {/* Radial center glow */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)',
        width: '60vw', height: '60vw',
        borderRadius: '50%',
        background: 'radial-gradient(ellipse at center, rgba(232,185,35,0.05) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      {/* ── String Lights ── */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 90, pointerEvents: 'none' }}>
        {/* Wire SVG */}
        <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: 90 }} preserveAspectRatio="none">
          <path
            d={`M 0,10 Q 25,${40} 50,10 Q 75,${-10} 100,10`}
            stroke="rgba(232,185,35,0.25)"
            strokeWidth="1"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Bulbs */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-around', alignItems: 'flex-start', paddingTop: 0 }}>
          {bulbs.map((b, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                paddingTop: b.sag + 5,
              }}
            >
              {/* Hanging wire */}
              <div style={{
                width: 1,
                height: 10 + b.sag * 0.3,
                background: 'rgba(232,185,35,0.3)',
              }} />
              {/* Bulb */}
              <div style={{
                width: 8, height: 8,
                borderRadius: '50%',
                background: '#E8B923',
                boxShadow: '0 0 8px 3px rgba(232,185,35,0.7)',
                animationName: 'flicker',
                animationDuration: `${b.duration}s`,
                animationDelay: `${b.delay}s`,
                animationTimingFunction: 'ease-in-out',
                animationIterationCount: 'infinite',
                animationDirection: 'alternate',
              }} />
            </div>
          ))}
        </div>
      </div>

      {/* ── Floating Particles ── */}
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            bottom: '10%',
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: p.color,
            animationName: 'particle-float',
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            animationTimingFunction: 'ease-out',
            animationIterationCount: 'infinite',
            pointerEvents: 'none',
            opacity: 0,
          }}
        />
      ))}

      {/* ── Content ── */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center pt-24 pb-8">

        {/* Large Hindi/Teko quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <blockquote style={{
            fontFamily: 'var(--font-devanagari)',
            fontSize: 'clamp(1.1rem, 3vw, 1.5rem)',
            color: '#F5EDD6',
            lineHeight: 1.8,
            fontStyle: 'italic',
          }}>
            "रोटी, दाल, घी — और यार की बात।
            <br />
            <span style={{ fontFamily: 'var(--font-teko)', fontStyle: 'normal', color: '#E8B923', fontSize: 'clamp(1.4rem, 4vw, 2rem)', letterSpacing: '0.05em' }}>
              यही है North 37 का जज़्बात।
            </span>
          </blockquote>
        </motion.div>

        <div className="my-10">
          <DividerPattern />
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              style={{
                padding: '1.5rem 1rem',
                border: '1px solid rgba(232,185,35,0.18)',
                borderRadius: '2px',
                background: 'rgba(232,185,35,0.03)',
              }}
            >
              <div style={{ fontSize: '2.2rem', marginBottom: 8 }}>{p.icon}</div>
              <h4 style={{
                fontFamily: 'var(--font-teko)',
                fontSize: '1.2rem',
                color: '#E8B923',
                letterSpacing: '0.04em',
                marginBottom: 6,
              }}>
                {p.title}
              </h4>
              <p style={{
                fontFamily: 'var(--font-hind)',
                fontSize: '0.82rem',
                color: 'rgba(245,237,214,0.55)',
                lineHeight: 1.7,
              }}>
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Charpai texture strip at bottom ── */}
      <div style={{ height: 60, overflow: 'hidden' }}>
        <svg width="100%" height="60" preserveAspectRatio="none" viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="charpai" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="10" y2="10" stroke="rgba(90,46,12,0.5)" strokeWidth="0.8" />
              <line x1="10" y1="0" x2="0" y2="10" stroke="rgba(90,46,12,0.5)" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="100" height="60" fill="url(#charpai)" />
          <rect width="100" height="2" fill="rgba(232,185,35,0.3)" />
        </svg>
      </div>
    </section>
  );
}
