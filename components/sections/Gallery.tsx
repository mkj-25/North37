'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import SectionTitle from '@/components/ui/SectionTitle';

const galleryItems = [
  { src: '/thali.jpg',      label: 'Our classic Thali platter',           tag: 'Food',     aspect: 'tall'  },
  { src: '/cheese.jpg',     label: 'Cheese loaded — dhaba style',         tag: 'Food',     aspect: 'short' },
  { src: '/ambience.webp',  label: 'Dhaba seating under the lights',      tag: 'Ambience', aspect: 'tall'  },
  { src: '/paratha.jpg',    label: 'Paratha fresh off the tawa',          tag: 'Food',     aspect: 'short' },
  { src: '/chaas.jpg',      label: 'Chaas — the desi coolant',            tag: 'Drinks',   aspect: 'tall'  },
  { src: '/ambience2.jpg',  label: 'Golden hour vibes at North 37',       tag: 'Ambience', aspect: 'short' },
  { src: '/food2.jpg',      label: 'Paneer Tikka in iron kadhai',         tag: 'Food',     aspect: 'tall'  },
  { src: '/sweets.jpg',     label: 'Gulab Jamun — मिठा Mantra',          tag: 'Sweets',   aspect: 'short' },
  { src: '/ambience3.jpg',  label: 'Street lights, highway vibes',        tag: 'Ambience', aspect: 'short' },
  { src: '/thali2.jpg',     label: 'Mini Thali — big flavours',           tag: 'Food',     aspect: 'tall'  },
  { src: '/menu.jpg',       label: 'The menu board — choose your weapon', tag: 'Food',     aspect: 'short' },
  { src: '/ambience4.jpg',  label: 'Festive decoration — dhaba nights',   tag: 'Ambience', aspect: 'short' },
];

const tagColors: Record<string, string> = {
  Food:     '#E8B923',
  Sweets:   '#C0392B',
  Drinks:   '#F5CE5A',
  Ambience: '#A0522D',
};

export default function Gallery() {
  return (
    <section id="gallery" style={{ background: '#0E0C09' }}>
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="mb-12 text-center">
          <SectionTitle
            hindiLabel="झाँक के देखो"
            title="Nazar Daaliye"
            subtitle="A glimpse into the North 37 world"
          />
        </div>

        {/* CSS Masonry grid */}
        <div
          style={{
            columns: 'var(--gallery-cols, 3)',
            columnGap: 12,
          }}
          className="[--gallery-cols:1] sm:[--gallery-cols:2] lg:[--gallery-cols:3]"
        >
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.src}
              style={{
                breakInside: 'avoid',
                marginBottom: 12,
                position: 'relative',
                overflow: 'hidden',
                borderRadius: '2px',
                cursor: 'pointer',
                height: item.aspect === 'tall' ? 300 : 210,
                background: '#1A1208',
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              whileHover="hover"
            >
              {/* Actual image */}
              <Image
                src={item.src}
                alt={item.label}
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              {/* Hover dark overlay */}
              <motion.div
                style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0)', zIndex: 1 }}
                variants={{ hover: { background: 'rgba(0,0,0,0.5)' } }}
                transition={{ duration: 0.25 }}
              />

              {/* Tag chip */}
              <div style={{
                position: 'absolute', top: 10, right: 10, zIndex: 3,
                background: tagColors[item.tag] || '#E8B923',
                color: '#1A1208',
                fontFamily: 'var(--font-hind)',
                fontSize: '0.65rem',
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: '100px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}>
                {item.tag}
              </div>

              {/* Label slides up on hover */}
              <motion.div
                style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  padding: '1rem',
                  zIndex: 3,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)',
                }}
                initial={{ y: 20, opacity: 0 }}
                variants={{ hover: { y: 0, opacity: 1 } }}
                transition={{ duration: 0.25 }}
              >
                <p style={{
                  fontFamily: 'var(--font-hind)',
                  fontSize: '0.82rem',
                  color: '#F5EDD6',
                  lineHeight: 1.3,
                }}>
                  {item.label}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
