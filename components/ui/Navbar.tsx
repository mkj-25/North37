'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import Image from 'next/image';

const navLinks = [
  { label: 'Home',        href: '#hero' },
  { label: 'About',       href: '#about' },
  { label: 'Menu',        href: '#menu' },
  { label: 'Gallery',     href: '#gallery' },
  { label: 'Experience',  href: '#experience' },
  { label: 'Location',    href: '#location' },
  { label: 'Contact',     href: '#contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const observersRef = useRef<IntersectionObserver[]>([]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    observersRef.current.forEach((o) => o.disconnect());
    observersRef.current = [];

    navLinks.forEach(({ href }) => {
      const id = href.replace('#', '');
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
      );
      observer.observe(el);
      observersRef.current.push(observer);
    });

    return () => observersRef.current.forEach((o) => o.disconnect());
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-8 h-16"
        style={{
          background: scrolled ? 'rgba(14, 12, 9, 0.95)' : 'rgba(14, 12, 9, 0.82)',
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(232, 185, 35, 0.18)',
          transition: 'background 0.3s ease',
        }}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Logo — actual truck image */}
        <button
          onClick={() => handleNavClick('#hero')}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity shrink-0"
          aria-label="North 37 Dhaba Home"
        >
          <div style={{
            position: 'relative', width: 44, height: 44,
            borderRadius: '50%',
            border: '2px solid rgba(232,185,35,0.7)',
            boxShadow: '0 0 12px rgba(232,185,35,0.3)',
            overflow: 'hidden',
            background: 'radial-gradient(ellipse at center, #FEFAF0 0%, #F5EDD6 100%)',
            flexShrink: 0,
          }}>
            <Image
              src="/truck-logo.png"
              alt="North 37 Dhaba Logo"
              fill
              style={{ objectFit: 'contain', padding: '5px' }}
              priority
            />
          </div>
          <span
            className="hidden sm:block font-teko text-mustard text-lg leading-none tracking-wide"
            style={{ fontFamily: 'var(--font-teko)' }}
          >
            NORTH <span className="text-rustic-red">37</span>
          </span>
        </button>

        {/* Desktop nav links */}
        <ul className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNavClick(link.href)}
                className={`nav-link ${activeSection === link.href.replace('#', '') ? 'active' : ''}`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop CTAs — Call + WhatsApp */}
        <div className="hidden lg:flex items-center gap-2">
          <motion.a
            href="tel:+919876543210"
            className="flex items-center gap-2 px-4 py-2 font-teko text-sm uppercase tracking-wider"
            style={{
              border: '1.5px solid #E8B923',
              color: '#E8B923',
              textDecoration: 'none',
              borderRadius: '2px',
            }}
            whileHover={{ scale: 1.04, boxShadow: '0 0 16px rgba(232,185,35,0.4)' }}
            whileTap={{ scale: 0.97 }}
          >
            <Phone size={14} />
            Call Us
          </motion.a>
          <motion.a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-4 py-2 font-teko text-sm uppercase tracking-wider"
            style={{
              background: '#22c55e',
              color: '#fff',
              textDecoration: 'none',
              borderRadius: '2px',
              fontFamily: 'var(--font-teko)',
            }}
            whileHover={{ scale: 1.04, boxShadow: '0 0 16px rgba(34,197,94,0.4)' }}
            whileTap={{ scale: 0.97 }}
          >
            <MessageSquare size={14} />
            WhatsApp
          </motion.a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden text-cream/80 hover:text-mustard transition-colors"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
      </motion.nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex flex-col"
            style={{ background: 'rgba(14,12,9,0.97)', backdropFilter: 'blur(20px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center justify-between px-6 h-16 border-b border-mustard/20">
              <div style={{
                position: 'relative', width: 44, height: 44,
                borderRadius: '50%',
                border: '2px solid rgba(232,185,35,0.7)',
                overflow: 'hidden',
                background: 'radial-gradient(ellipse at center, #FEFAF0 0%, #F5EDD6 100%)',
              }}>
                <Image src="/truck-logo.png" alt="North 37 Dhaba" fill style={{ objectFit: 'contain', padding: '5px' }} />
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                className="text-cream/70 hover:text-mustard transition-colors"
                aria-label="Close menu"
              >
                <X size={26} />
              </button>
            </div>

            <div className="flex flex-col items-center justify-center flex-1 gap-2 pb-10">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="font-teko text-4xl text-cream/70 hover:text-mustard transition-colors tracking-wider uppercase py-2"
                  style={{ fontFamily: 'var(--font-teko)' }}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.4 }}
                >
                  {link.label}
                </motion.button>
              ))}

              {/* Mobile Call + WhatsApp */}
              <motion.div
                className="flex gap-3 mt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65 }}
              >
                <a
                  href="tel:+919876543210"
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    padding: '12px 24px',
                    fontFamily: 'var(--font-teko)',
                    fontSize: '1.1rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    color: '#E8B923',
                    border: '2px solid #E8B923',
                    textDecoration: 'none',
                    borderRadius: '2px',
                  }}
                >
                  <Phone size={16} /> Call Us
                </a>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    padding: '12px 24px',
                    fontFamily: 'var(--font-teko)',
                    fontSize: '1.1rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    color: '#fff',
                    background: '#22c55e',
                    textDecoration: 'none',
                    borderRadius: '2px',
                  }}
                >
                  <MessageSquare size={16} /> WhatsApp
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
