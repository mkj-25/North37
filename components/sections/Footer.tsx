'use client';

import { motion } from 'framer-motion';
import { MessageSquare, Phone } from 'lucide-react';

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const navLinks = [
  { label: 'Home',       href: '#hero' },
  { label: 'About',      href: '#about' },
  { label: 'Menu',       href: '#menu' },
  { label: 'Gallery',    href: '#gallery' },
  { label: 'Experience', href: '#experience' },
  { label: 'Location',   href: '#location' },
  { label: 'Contact',    href: '#contact' },
];

function TruckLogo() {
  return (
    <svg width="130" height="58" viewBox="0 0 130 58" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="8" width="88" height="36" rx="1" fill="#E8B923" />
      <rect x="2" y="6" width="88" height="5" rx="1" fill="#C49A10" />
      <rect x="2" y="36" width="88" height="5" fill="#C0392B" />
      <rect x="90" y="16" width="36" height="28" rx="1" fill="#E8B923" />
      <rect x="95" y="18" width="25" height="15" rx="1" fill="#1A1208" fillOpacity="0.75" />
      <rect x="124" y="18" width="6" height="22" rx="0.5" fill="#1A1208" />
      <rect x="124" y="24" width="6" height="3" fill="#C49A10" />
      <circle cx="125" cy="32" r="3.5" fill="#FFF9E0" />
      <circle cx="22" cy="50" r="7" fill="#1A1208" stroke="#E8B923" strokeWidth="1.5" />
      <circle cx="22" cy="50" r="3" fill="#2A1A08" />
      <circle cx="65" cy="50" r="7" fill="#1A1208" stroke="#E8B923" strokeWidth="1.5" />
      <circle cx="65" cy="50" r="3" fill="#2A1A08" />
      <circle cx="108" cy="50" r="7" fill="#1A1208" stroke="#E8B923" strokeWidth="1.5" />
      <circle cx="108" cy="50" r="3" fill="#2A1A08" />
      <text x="46" y="26" textAnchor="middle" fill="#5A2E0C" fontSize="7.5" fontWeight="bold" fontFamily="Arial" letterSpacing="0.5">NORTH 37</text>
      <text x="46" y="35" textAnchor="middle" fill="#5A2E0C" fontSize="5.5" fontFamily="Arial">दिल से देसी ढाबा</text>
    </svg>
  );
}

// SVG ethnic top border
function EthnicBorder() {
  return (
    <svg width="100%" height="18" viewBox="0 0 400 18" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="ethnic" x="0" y="0" width="20" height="18" patternUnits="userSpaceOnUse">
          <path d="M10 2 L18 10 L10 18 L2 10 Z" fill="none" stroke="rgba(232,185,35,0.28)" strokeWidth="1" />
          <circle cx="10" cy="10" r="2" fill="none" stroke="rgba(232,185,35,0.18)" strokeWidth="0.8" />
        </pattern>
      </defs>
      <rect width="100%" height="18" fill="url(#ethnic)" />
    </svg>
  );
}

export default function Footer() {
  const handleNav = (href: string) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{ background: '#0A0700' }}>
      {/* Ethnic top border */}
      <EthnicBorder />

      <div className="max-w-4xl mx-auto px-6 md:px-12 py-14 text-center">

        {/* Truck logo */}
        <motion.div
          className="flex justify-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <TruckLogo />
        </motion.div>

        {/* Restaurant name */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h2 style={{
            fontFamily: 'var(--font-teko)',
            fontSize: 'clamp(1.8rem, 5vw, 2.8rem)',
            color: '#E8B923',
            letterSpacing: '0.08em',
            lineHeight: 1,
            marginBottom: 4,
          }}>
            NORTH <span style={{ color: '#C0392B' }}>37</span> DHABA
          </h2>
          <p style={{
            fontFamily: 'var(--font-devanagari)',
            fontSize: '0.85rem',
            color: 'rgba(245,237,214,0.55)',
            marginBottom: 4,
          }}>
            दिल से देसी ढाबा
          </p>
          <p style={{
            fontFamily: 'var(--font-hind)',
            fontSize: '0.72rem',
            color: 'rgba(245,237,214,0.35)',
            letterSpacing: '0.12em',
          }}>
            Kulcha &nbsp;|&nbsp; Paratha &nbsp;|&nbsp; Thali&apos;s &nbsp;|&nbsp; Pavbhaji
          </p>
        </motion.div>

        {/* Nav links */}
        <motion.nav
          className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              style={{
                fontFamily: 'var(--font-hind)',
                fontSize: '0.8rem',
                color: 'rgba(232,185,35,0.55)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                transition: 'color 0.2s',
                letterSpacing: '0.06em',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#E8B923')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(232,185,35,0.55)')}
            >
              {link.label}
            </button>
          ))}
        </motion.nav>

        {/* Social icons */}
        <motion.div
          className="flex justify-center gap-5 mt-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {[
            { icon: <InstagramIcon />, href: 'https://instagram.com/north37dhaba', label: 'Instagram' },
            { icon: <MessageSquare size={20} />, href: 'https://wa.me/919876543210', label: 'WhatsApp' },
            { icon: <Phone size={20} />, href: 'tel:+919876543210', label: 'Phone' },
          ].map(({ icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={label}
              style={{ color: 'rgba(232,185,35,0.5)', transition: 'color 0.2s, transform 0.2s', display: 'flex' }}
              whileHover={{ scale: 1.15, color: '#E8B923' } as any}
            >
              {icon}
            </motion.a>
          ))}
        </motion.div>

        {/* Divider */}
        <div style={{ height: 1, background: 'rgba(232,185,35,0.12)', margin: '2rem 0' }} />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
          <p style={{ fontFamily: 'var(--font-hind)', fontSize: '0.72rem', color: 'rgba(245,237,214,0.28)' }}>
            © 2024 North 37 Dhaba. All rights reserved.
          </p>
          <p style={{ fontFamily: 'var(--font-hind)', fontSize: '0.72rem', color: 'rgba(245,237,214,0.28)' }}>
            Made with ❤️ in Pune
          </p>
        </div>
      </div>
    </footer>
  );
}
