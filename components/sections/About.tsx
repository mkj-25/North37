'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '@/components/ui/SectionTitle';
import DividerPattern from '@/components/ui/DividerPattern';

const stats = [
  { value: '100%', label: 'Pure Veg' },
  { value: 'Desi Ghee', label: 'Cooking' },
  { value: '0', label: 'Food Colour' },
];

export default function About() {
  return (
    <section
      id="about"
      style={{
        background: '#111111',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Wood texture overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `repeating-linear-gradient(
            45deg,
            rgba(90,46,12,0.04) 0px,
            rgba(90,46,12,0.04) 1px,
            transparent 1px,
            transparent 12px
          ), repeating-linear-gradient(
            -45deg,
            rgba(90,46,12,0.03) 0px,
            rgba(90,46,12,0.03) 1px,
            transparent 1px,
            transparent 12px
          )`,
          pointerEvents: 'none',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — Reviews */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p style={{
              fontFamily: 'var(--font-teko)',
              fontSize: '1.6rem',
              color: '#E8B923',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              marginBottom: '1.5rem',
            }}>
              That&apos;s what they said!
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                {
                  name: 'Sudha Jain',
                  badge: 'Local Guide \u00b7 223 reviews \u00b7 1898 photos',
                  text: 'North37 Dhaba is a must-visit for veg lovers! Tried the chole bhature, raj kachori, aloo tikki chaat and the Amritsari thali \u2013 every dish was flavorful and authentic. Amazing food, great portions, and perfect dhaba vibes. Loved it!',
                },
                {
                  name: 'Poojan Sethi',
                  badge: 'Local Guide \u00b7 22 reviews \u00b7 318 photos',
                  meta: 'Dinner  |  \u20b9600\u2013800',
                  text: 'The place truly gives dhaba vibes and the food tastes authentic. The peri peri paratha is a must try and dal makhni is the absolute best. The dry fruit lassi is another gold item on their menu.',
                },
                {
                  name: 'Yogesh Dharmadhikari',
                  badge: 'Local Guide \u00b7 131 reviews \u00b7 158 photos',
                  meta: 'Dinner  |  \u20b9200\u2013400',
                  text: 'Pure Veg Restaurant...Punjabi Dishes are very good...Especially liked the Parathas..',
                },
              ].map((review, i) => (
                <motion.div
                  key={review.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  style={{
                    padding: '1.25rem 1.4rem',
                    background: 'rgba(232,185,35,0.04)',
                    border: '1px solid rgba(232,185,35,0.18)',
                    borderRadius: '2px',
                  }}
                >
                  <div style={{ display: 'flex', gap: 2, marginBottom: 8 }}>
                    {[...Array(5)].map((_, s) => (
                      <span key={s} style={{ color: '#E8B923', fontSize: '0.85rem' }}>{'\u2605'}</span>
                    ))}
                  </div>
                  <p style={{
                    fontFamily: 'var(--font-hind)',
                    fontSize: '0.85rem',
                    color: 'rgba(245,237,214,0.7)',
                    lineHeight: 1.7,
                    marginBottom: 10,
                    fontStyle: 'italic',
                  }}>
                    {'\u201C'}{review.text}{'\u201D'}
                  </p>
                  <div>
                    <p style={{
                      fontFamily: 'var(--font-teko)',
                      fontSize: '1rem',
                      color: '#F5EDD6',
                      letterSpacing: '0.04em',
                      lineHeight: 1.2,
                    }}>
                      {review.name}
                    </p>
                    <p style={{
                      fontFamily: 'var(--font-hind)',
                      fontSize: '0.68rem',
                      color: 'rgba(232,185,35,0.55)',
                      letterSpacing: '0.03em',
                    }}>
                      {review.badge}
                    </p>
                    {review.meta && (
                      <p style={{
                        fontFamily: 'var(--font-hind)',
                        fontSize: '0.68rem',
                        color: 'rgba(245,237,214,0.35)',
                      }}>
                        {review.meta}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Story Text */}
          <div>
            <SectionTitle
              hindiLabel="हमारी कहानी"
              title="Ek Dhaba, Hazaron Yaadein"
              subtitle="Where the highway meets your heart"
              centered={false}
            />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 space-y-4"
            >
              <p style={{ fontFamily: 'var(--font-hind)', color: 'rgba(245,237,214,0.7)', lineHeight: 1.9, fontSize: '1rem' }}>
                North 37 Dhaba was born from a simple craving — the kind that hits you on a long road trip when the smell of fresh Kulchas and Dal Tadka wafts from a roadside dhaba. We brought that highway magic to Mukund Nagar, Pune.
              </p>
              <p style={{ fontFamily: 'var(--font-hind)', color: 'rgba(245,237,214,0.7)', lineHeight: 1.9, fontSize: '1rem' }}>
                Every dish is made with desi ghee, no food colour, no preservatives — just honest, handcrafted flavours like Nani used to make. <strong style={{ color: '#F5CE5A' }}>Dil Se. Always.</strong>
              </p>
            </motion.div>

            {/* Decorative divider */}
            <div className="my-8">
              <DividerPattern />
            </div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4, staggerChildren: 0.1 }}
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-teko)',
                      fontSize: stat.value.length > 3 ? '1.4rem' : '2.2rem',
                      color: '#E8B923',
                      lineHeight: 1,
                      fontWeight: 700,
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-hind)',
                      fontSize: '0.75rem',
                      color: 'rgba(245,237,214,0.5)',
                      marginTop: 4,
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                    }}
                  >
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
