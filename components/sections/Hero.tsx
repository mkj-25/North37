'use client';

import { motion } from 'framer-motion';
import { ChevronDown, Phone, MessageSquare, UtensilsCrossed, MapPin } from 'lucide-react';
import Image from 'next/image';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (d: number = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.75, delay: d, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        position: 'relative',
        background: '#0E0C09',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* ── Background radial glow ── */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(232,185,35,0.06) 0%, transparent 65%)',
      }} />

      {/* ── Top / bottom gradient vignette ── */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'linear-gradient(to bottom, rgba(14,12,9,0.65) 0%, transparent 20%, transparent 75%, rgba(14,12,9,0.9) 100%)',
      }} />

      {/* ── Main Content ── */}
      <div
        className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-12"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          alignItems: 'center',
          gap: '3rem',
          paddingTop: '5rem',
          paddingBottom: '4rem',
        }}
      >
        {/* ════ LEFT — Text Block ════ */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem' }}>

          {/* Hindi badge */}
          <motion.span
            custom={0.3} variants={fadeUp} initial="hidden" animate="visible"
            style={{
              fontFamily: 'var(--font-devanagari)',
              fontSize: '0.9rem',
              color: '#F5CE5A',
              letterSpacing: '0.12em',
              opacity: 0.85,
            }}
          >
            दिल से देसी ढाबा
          </motion.span>

          {/* NORTH 37 */}
          <div style={{ overflow: 'hidden', lineHeight: 0.9 }}>
            <motion.h1
              custom={0.45} variants={fadeUp} initial="hidden" animate="visible"
              style={{
                fontFamily: 'var(--font-teko)',
                fontSize: 'clamp(4rem, 8vw, 7.5rem)',
                color: '#E8B923',
                fontWeight: 700,
                letterSpacing: '0.02em',
                lineHeight: 0.92,
                margin: 0,
              }}
            >
              NORTH{' '}
              <span style={{ color: '#C0392B' }}>37</span>
            </motion.h1>
            <motion.span
              custom={0.58} variants={fadeUp} initial="hidden" animate="visible"
              style={{
                fontFamily: 'var(--font-teko)',
                fontSize: 'clamp(1.8rem, 3.5vw, 3.2rem)',
                color: '#F5EDD6',
                letterSpacing: '0.55em',
                fontWeight: 400,
                display: 'block',
                marginTop: '0.3rem',
              }}
            >
              DHABA
            </motion.span>
          </div>

          {/* Decorative line */}
          <motion.div
            custom={0.7} variants={fadeUp} initial="hidden" animate="visible"
            style={{
              display: 'flex', alignItems: 'center', gap: 10, width: '100%', maxWidth: 300,
            }}
          >
            <div style={{ flex: 1, height: 1, background: 'linear-gradient(to right, #E8B923, transparent)' }} />
            <span style={{ color: '#E8B923', fontSize: '0.7rem' }}>◆</span>
          </motion.div>

          {/* Tagline */}
          <motion.p
            custom={0.82} variants={fadeUp} initial="hidden" animate="visible"
            style={{
              fontFamily: 'var(--font-hind)',
              fontSize: '0.95rem',
              color: 'rgba(245,237,214,0.55)',
              lineHeight: 1.65,
              maxWidth: 380,
              margin: 0,
            }}
          >
            Authentic North Indian flavours, cooked in pure desi ghee. No shortcuts. No artificial colour. Just real food with soul.
          </motion.p>

          {/* Cuisine tags */}
          <motion.div
            custom={0.92} variants={fadeUp} initial="hidden" animate="visible"
            style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}
          >
            {['Kulcha', 'Paratha', 'Thali', 'Dal Makhani', 'Pavbhaji'].map(tag => (
              <span
                key={tag}
                style={{
                  fontFamily: 'var(--font-hind)',
                  fontSize: '0.72rem',
                  color: 'rgba(232,185,35,0.7)',
                  border: '1px solid rgba(232,185,35,0.25)',
                  padding: '3px 10px',
                  letterSpacing: '0.06em',
                }}
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap gap-3 mt-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Explore Menu */}
            <motion.button
              onClick={() => scrollTo('menu')}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '13px 28px',
                fontFamily: 'var(--font-teko)',
                fontSize: '1rem',
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: '#5A2E0C',
                background: '#E8B923',
                border: '2px solid #E8B923',
                cursor: 'pointer',
                fontWeight: 700,
              }}
              whileHover={{ scale: 1.04, boxShadow: '0 0 24px rgba(232,185,35,0.5)' }}
              whileTap={{ scale: 0.97 }}
            >
              <UtensilsCrossed size={15} />
              Explore Menu
            </motion.button>

            {/* Call Us */}
            <motion.a
              href="tel:+919876543210"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '13px 24px',
                fontFamily: 'var(--font-teko)',
                fontSize: '1rem',
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: '#E8B923',
                background: 'transparent',
                border: '2px solid #E8B923',
                textDecoration: 'none',
                fontWeight: 600,
              }}
              whileHover={{ scale: 1.04, boxShadow: '0 0 18px rgba(232,185,35,0.35)' }}
              whileTap={{ scale: 0.97 }}
            >
              <Phone size={15} />
              Call Us
            </motion.a>

            {/* WhatsApp */}
            <motion.a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '13px 24px',
                fontFamily: 'var(--font-teko)',
                fontSize: '1rem',
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: '#fff',
                background: '#22c55e',
                border: '2px solid #22c55e',
                textDecoration: 'none',
                fontWeight: 600,
              }}
              whileHover={{ scale: 1.04, boxShadow: '0 0 18px rgba(34,197,94,0.4)' }}
              whileTap={{ scale: 0.97 }}
            >
              <MessageSquare size={15} />
              WhatsApp
            </motion.a>
          </motion.div>

          {/* Location badge */}
          <motion.div
            custom={1.3} variants={fadeUp} initial="hidden" animate="visible"
            style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}
          >
            <MapPin size={13} color="rgba(232,185,35,0.5)" />
            <span style={{
              fontFamily: 'var(--font-hind)',
              fontSize: '0.75rem',
              color: 'rgba(245,237,214,0.35)',
              letterSpacing: '0.06em',
            }}>
              Mukund Nagar, Pune &nbsp;·&nbsp; 11 AM – 11 PM
            </span>
          </motion.div>
        </div>

        {/* ════ RIGHT — Circular Truck Medallion ════ */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div style={{ position: 'relative', width: 'min(400px, 42vw)', aspectRatio: '1 / 1' }}>

            {/* ── Outer radial glow ── */}
            <div style={{
              position: 'absolute',
              inset: '-15%',
              borderRadius: '50%',
              background: 'radial-gradient(ellipse at center, rgba(232,185,35,0.18) 0%, transparent 65%)',
              pointerEvents: 'none',
            }} />

            {/* ── Slow-rotating dashed ring ── */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                inset: '-6%',
                borderRadius: '50%',
                border: '1.5px dashed rgba(232,185,35,0.28)',
                pointerEvents: 'none',
              }}
            />

            {/* ── Outer solid ring ── */}
            <div style={{
              position: 'absolute',
              inset: '0%',
              borderRadius: '50%',
              border: '3px solid rgba(232,185,35,0.55)',
              boxShadow: '0 0 30px rgba(232,185,35,0.2), inset 0 0 30px rgba(232,185,35,0.06)',
              pointerEvents: 'none',
            }} />

            {/* ── Inner ring (double border effect) ── */}
            <div style={{
              position: 'absolute',
              inset: '5%',
              borderRadius: '50%',
              border: '1px solid rgba(232,185,35,0.22)',
              pointerEvents: 'none',
            }} />

            {/* ── Circular image clip — cream interior = premium stamp look ── */}
            <div style={{
              position: 'absolute',
              inset: '2%',
              borderRadius: '50%',
              overflow: 'hidden',
              background: 'radial-gradient(ellipse at center, #FEFAF0 0%, #F5EDD6 60%, #EDE0C4 100%)',
              boxShadow: 'inset 0 4px 24px rgba(0,0,0,0.18), inset 0 0 0 2px rgba(232,185,35,0.15)',
            }}>
              <Image
                src="/truck-logo.png"
                alt="North 37 Dhaba — Dil Se Desi Dhaba"
                fill
                style={{ objectFit: 'contain', padding: '10%' }}
                priority
              />
            </div>

            {/* ── Bottom label stamp ── */}
            <motion.div
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                bottom: '-12%',
                left: '50%',
                transform: 'translateX(-50%)',
                whiteSpace: 'nowrap',
                fontFamily: 'var(--font-teko)',
                fontSize: 'clamp(0.65rem, 1.2vw, 0.85rem)',
                color: 'rgba(232,185,35,0.55)',
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
              }}
            >
              ✦ &nbsp; Mukund Nagar, Pune &nbsp; ✦
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Mobile styles moved to globals.css to avoid hydration mismatch */}

      {/* ── Scroll indicator ── */}
      <motion.button
        onClick={() => scrollTo('about')}
        style={{
          position: 'absolute', bottom: '1.75rem', left: '50%',
          transform: 'translateX(-50%)', zIndex: 10,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
          background: 'none', border: 'none', cursor: 'pointer',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, -7, 0] } as any}
        transition={{ opacity: { delay: 2.5, duration: 0.6 }, y: { duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 2.5 } }}
      >
        <span style={{
          fontFamily: 'var(--font-hind)', fontSize: '0.68rem',
          color: 'rgba(245,237,214,0.3)', letterSpacing: '0.1em',
        }}>
          Scroll karo, yaar
        </span>
        <ChevronDown size={18} color="rgba(232,185,35,0.45)" />
      </motion.button>
    </section>
  );
}
