'use client';

import { motion } from 'framer-motion';
import { Phone, MessageSquare, Clock, MapPin } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import Image from 'next/image';

function InstagramIcon({ size = 20, color = '#C0392B' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill={color} stroke="none" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section id="contact" style={{ background: '#0E0C09' }}>
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="mb-12 text-center">
          <SectionTitle
            hindiLabel="बुकिंग के लिए"
            title="Reserve Karo Yaar"
            subtitle="No forms, no fuss — just call or WhatsApp us directly"
          />
        </div>

        {/* Main CTA cards — large, prominent */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">

          {/* Call card */}
          <motion.a
            href="tel:+919876543210"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6, boxShadow: '0 20px 60px rgba(232,185,35,0.2)' }}
            whileTap={{ scale: 0.98 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              padding: '3rem 2rem',
              background: 'linear-gradient(135deg, #1A1208, #2A1A08)',
              border: '2px solid rgba(232,185,35,0.4)',
              borderRadius: '2px',
              textDecoration: 'none',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Background glow */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(ellipse at center, rgba(232,185,35,0.06) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />

            <div style={{
              width: 72, height: 72, borderRadius: '50%',
              background: 'rgba(232,185,35,0.15)',
              border: '2px solid rgba(232,185,35,0.5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative',
            }}>
              <Phone size={32} color="#E8B923" />
            </div>

            <div style={{ textAlign: 'center' }}>
              <p style={{ fontFamily: 'var(--font-hind)', fontSize: '0.72rem', color: 'rgba(245,237,214,0.4)', textTransform: 'uppercase', letterSpacing: '0.18em', marginBottom: 6 }}>
                Call to Reserve
              </p>
              <p style={{ fontFamily: 'var(--font-teko)', fontSize: '2rem', color: '#E8B923', lineHeight: 1, letterSpacing: '0.06em' }}>
                +91 98765 43210
              </p>
              <p style={{ fontFamily: 'var(--font-hind)', fontSize: '0.82rem', color: 'rgba(245,237,214,0.5)', marginTop: 6 }}>
                Mon–Sun, 11 AM – 11 PM
              </p>
            </div>

            <div style={{
              padding: '10px 32px',
              background: '#E8B923',
              color: '#5A2E0C',
              fontFamily: 'var(--font-teko)',
              fontSize: '1.1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.14em',
              fontWeight: 700,
              borderRadius: '2px',
              marginTop: 4,
            }}>
              📞 Call Now
            </div>
          </motion.a>

          {/* WhatsApp card */}
          <motion.a
            href="https://wa.me/919876543210?text=Hello%20North%2037%20Dhaba%2C%20I%20would%20like%20to%20make%20a%20reservation"
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6, boxShadow: '0 20px 60px rgba(34,197,94,0.2)' }}
            whileTap={{ scale: 0.98 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              padding: '3rem 2rem',
              background: 'linear-gradient(135deg, #0A1A10, #0D2214)',
              border: '2px solid rgba(34,197,94,0.35)',
              borderRadius: '2px',
              textDecoration: 'none',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Background glow */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(ellipse at center, rgba(34,197,94,0.06) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />

            <div style={{
              width: 72, height: 72, borderRadius: '50%',
              background: 'rgba(34,197,94,0.12)',
              border: '2px solid rgba(34,197,94,0.45)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative',
            }}>
              <MessageSquare size={32} color="#22c55e" />
            </div>

            <div style={{ textAlign: 'center' }}>
              <p style={{ fontFamily: 'var(--font-hind)', fontSize: '0.72rem', color: 'rgba(245,237,214,0.4)', textTransform: 'uppercase', letterSpacing: '0.18em', marginBottom: 6 }}>
                WhatsApp to Reserve
              </p>
              <p style={{ fontFamily: 'var(--font-teko)', fontSize: '2rem', color: '#22c55e', lineHeight: 1, letterSpacing: '0.06em' }}>
                +91 98765 43210
              </p>
              <p style={{ fontFamily: 'var(--font-hind)', fontSize: '0.82rem', color: 'rgba(245,237,214,0.5)', marginTop: 6 }}>
                Quick reply guaranteed
              </p>
            </div>

            <div style={{
              padding: '10px 32px',
              background: '#22c55e',
              color: '#fff',
              fontFamily: 'var(--font-teko)',
              fontSize: '1.1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.14em',
              fontWeight: 700,
              borderRadius: '2px',
              marginTop: 4,
            }}>
              💬 Chat on WhatsApp
            </div>
          </motion.a>
        </div>

        {/* Info strip */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          {[
            {
              icon: <Clock size={18} color="#E8B923" />,
              label: 'Hours',
              value: '11 AM – 11 PM',
              sub: 'Open all days',
            },
            {
              icon: <MapPin size={18} color="#E8B923" />,
              label: 'Location',
              value: 'Mukund Nagar',
              sub: 'Pune, Maharashtra',
            },
            {
              icon: <InstagramIcon size={18} color="#E8B923" />,
              label: 'Instagram',
              value: '@north37dhaba',
              sub: 'Follow for updates',
            },
          ].map((item, i) => (
            <div
              key={item.label}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '1rem 1.25rem',
                border: '1px solid rgba(232,185,35,0.18)',
                borderRadius: '2px',
                background: 'rgba(232,185,35,0.03)',
              }}
            >
              <div style={{
                width: 38, height: 38, borderRadius: '2px',
                background: 'rgba(232,185,35,0.08)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                {item.icon}
              </div>
              <div>
                <p style={{ fontFamily: 'var(--font-hind)', fontSize: '0.65rem', color: 'rgba(245,237,214,0.35)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 1 }}>
                  {item.label}
                </p>
                <p style={{ fontFamily: 'var(--font-baloo)', fontSize: '0.95rem', color: '#F5EDD6', fontWeight: 600 }}>
                  {item.value}
                </p>
                <p style={{ fontFamily: 'var(--font-hind)', fontSize: '0.72rem', color: 'rgba(245,237,214,0.4)' }}>
                  {item.sub}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Truck image + tagline at bottom */}
        <motion.div
          className="flex flex-col items-center mt-14 gap-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div style={{ position: 'relative', width: 120, height: 120, filter: 'drop-shadow(0 0 20px rgba(232,185,35,0.25))' }}>
            <Image src="/truck-logo.png" alt="North 37 Dhaba" fill style={{ objectFit: 'contain', mixBlendMode: 'screen' }} />
          </div>
          <p style={{ fontFamily: 'var(--font-devanagari)', fontSize: '1rem', color: 'rgba(232,185,35,0.6)', textAlign: 'center' }}>
            दिल से देसी ढाबा — हम यहाँ हैं 🙏
          </p>
        </motion.div>
      </div>
    </section>
  );
}
