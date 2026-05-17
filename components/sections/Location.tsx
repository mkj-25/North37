'use client';

import { motion } from 'framer-motion';
import { MapPin, Clock, Phone } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import CTAButton from '@/components/ui/CTAButton';

function InstagramIcon({ size = 18, color = '#E8B923' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill={color} stroke="none" />
    </svg>
  );
}

export default function Location() {
  return (
    <section id="location" style={{ background: '#111111' }}>
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="mb-12 text-center">
          <SectionTitle
            hindiLabel="पता और समय"
            title="Aa Jao Yaar"
            subtitle="We&apos;re always here — Mukund Nagar, Pune"
          />
        </div>

        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{
              border: '1px solid rgba(232,185,35,0.3)',
              background: '#1A1208',
              padding: '2.5rem',
              borderRadius: '2px',
              maxWidth: 560,
              width: '100%',
            }}
          >
            {/* Address */}
            <div className="flex gap-4 mb-6">
              <div style={{
                width: 40, height: 40, borderRadius: '2px',
                background: 'rgba(232,185,35,0.1)',
                border: '1px solid rgba(232,185,35,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <MapPin size={18} color="#E8B923" />
              </div>
              <div>
                <p style={{ fontFamily: 'var(--font-teko)', fontSize: '1.1rem', color: '#E8B923', letterSpacing: '0.06em' }}>ADDRESS</p>
                <p style={{ fontFamily: 'var(--font-hind)', fontSize: '0.9rem', color: 'rgba(245,237,214,0.75)', lineHeight: 1.7 }}>
                  Shop No. 5, Shankar Rao Lohane Marg,<br />
                  Mukund Nagar, Pune,<br />
                  Maharashtra 411037
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4 mb-6">
              <div style={{
                width: 40, height: 40, borderRadius: '2px',
                background: 'rgba(232,185,35,0.1)',
                border: '1px solid rgba(232,185,35,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Clock size={18} color="#E8B923" />
              </div>
              <div>
                <p style={{ fontFamily: 'var(--font-teko)', fontSize: '1.1rem', color: '#E8B923', letterSpacing: '0.06em' }}>HOURS</p>
                <p style={{ fontFamily: 'var(--font-hind)', fontSize: '0.9rem', color: 'rgba(245,237,214,0.75)', lineHeight: 1.7 }}>
                  Mon – Sun: 11:00 AM – 11:00 PM<br />
                  <span style={{ color: 'rgba(245,237,214,0.45)', fontSize: '0.8rem' }}>
                    Pav Bhaji available after 4 PM
                  </span>
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4 mb-6">
              <div style={{
                width: 40, height: 40, borderRadius: '2px',
                background: 'rgba(232,185,35,0.1)',
                border: '1px solid rgba(232,185,35,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Phone size={18} color="#E8B923" />
              </div>
              <div>
                <p style={{ fontFamily: 'var(--font-teko)', fontSize: '1.1rem', color: '#E8B923', letterSpacing: '0.06em' }}>PHONE</p>
                <p style={{ fontFamily: 'var(--font-hind)', fontSize: '0.9rem', color: 'rgba(245,237,214,0.75)' }}>
                  +91 98765 43210
                </p>
              </div>
            </div>

            {/* Instagram */}
            <div className="flex gap-4 mb-8">
              <div style={{
                width: 40, height: 40, borderRadius: '2px',
                background: 'rgba(232,185,35,0.1)',
                border: '1px solid rgba(232,185,35,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <InstagramIcon size={18} color="#E8B923" />
              </div>
              <div>
                <p style={{ fontFamily: 'var(--font-teko)', fontSize: '1.1rem', color: '#E8B923', letterSpacing: '0.06em' }}>INSTAGRAM</p>
                <p style={{ fontFamily: 'var(--font-hind)', fontSize: '0.9rem', color: 'rgba(245,237,214,0.75)' }}>
                  @north37dhaba
                </p>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3 justify-center">
              <CTAButton variant="primary" href="tel:+919876543210">
                📞 Call Now
              </CTAButton>
              <motion.a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  padding: '12px 24px',
                  fontFamily: 'var(--font-teko)',
                  fontSize: '1rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: '#22c55e',
                  border: '2px solid #22c55e',
                  background: 'transparent',
                  cursor: 'pointer',
                  textDecoration: 'none',
                }}
                whileHover={{ scale: 1.03, boxShadow: '0 0 20px rgba(34,197,94,0.35)' }}
                whileTap={{ scale: 0.97 }}
              >
                💬 WhatsApp
              </motion.a>
              <motion.a
                href="https://instagram.com/north37dhaba"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  padding: '12px 24px',
                  fontFamily: 'var(--font-teko)',
                  fontSize: '1rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: '#F5EDD6',
                  border: '2px solid #C0392B',
                  background: 'transparent',
                  cursor: 'pointer',
                  textDecoration: 'none',
                }}
                whileHover={{ scale: 1.03, boxShadow: '0 0 20px rgba(192,57,43,0.35)' }}
                whileTap={{ scale: 0.97 }}
              >
                📸 Follow Us
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
