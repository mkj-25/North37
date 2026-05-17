'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '@/components/ui/SectionTitle';
import MenuCard from '@/components/ui/MenuCard';
import { menuData } from '@/lib/menuData';

const OYE_ID = 'oye';

export default function Menu() {
  const [activeId, setActiveId] = useState(menuData[0].id);
  const categoryRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const sidebarRef = useRef<HTMLDivElement>(null);

  // Scroll-spy: detect which category is in view
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    menuData.forEach(({ id }) => {
      const el = categoryRefs.current[id];
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveId(id); },
        { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollToCategory = (id: string) => {
    setActiveId(id);
    categoryRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="menu" style={{ background: '#111111', paddingTop: '5rem', paddingBottom: '6rem' }}>
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="mb-10 text-center">
          <SectionTitle
            hindiLabel="खाने का मज़ा"
            title="The Menu"
            subtitle="Pure veg. Desi Ghee. No food colour. Always."
          />
        </div>

        {/* Mobile: horizontal tab scroll */}
        <div className="flex md:hidden gap-2 overflow-x-auto pb-3 mb-6 scroll-hidden">
          {menuData.map((cat) => (
            <button
              key={cat.id}
              onClick={() => scrollToCategory(cat.id)}
              style={{
                fontFamily: 'var(--font-hind)',
                whiteSpace: 'nowrap',
                padding: '6px 14px',
                borderRadius: '2px',
                fontSize: '0.8rem',
                border: activeId === cat.id ? '1px solid #E8B923' : '1px solid rgba(232,185,35,0.2)',
                background: activeId === cat.id ? 'rgba(232,185,35,0.12)' : 'transparent',
                color: activeId === cat.id ? '#E8B923' : 'rgba(245,237,214,0.5)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>

        <div className="flex gap-8">
          {/* Desktop: Sticky sidebar */}
          <aside
            ref={sidebarRef}
            className="hidden md:block shrink-0"
            style={{ width: 230, position: 'sticky', top: '5rem', alignSelf: 'flex-start', maxHeight: 'calc(100vh - 7rem)', overflowY: 'auto' }}
          >
            {menuData.map((cat) => (
              <button
                key={cat.id}
                onClick={() => scrollToCategory(cat.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  width: '100%',
                  padding: '10px 14px',
                  textAlign: 'left' as const,
                  cursor: 'pointer',
                  background: activeId === cat.id ? 'rgba(232,185,35,0.08)' : 'transparent',
                  borderLeft: activeId === cat.id ? '3px solid #E8B923' : '3px solid transparent',
                  borderTop: 'none',
                  borderRight: 'none',
                  borderBottom: 'none',
                  transition: 'all 0.2s ease',
                }}
              >
                <span style={{ fontSize: '1.1rem' }}>{cat.emoji}</span>
                <div>
                  <div style={{
                    fontFamily: 'var(--font-hind)',
                    fontSize: '0.78rem',
                    color: activeId === cat.id ? '#E8B923' : 'rgba(245,237,214,0.45)',
                    lineHeight: 1.2,
                    transition: 'color 0.2s',
                  }}>
                    {cat.hindiLabel}
                  </div>
                </div>
              </button>
            ))}
          </aside>

          {/* Menu item list */}
          <div className="flex-1 min-w-0">
            {menuData.map((cat) => (
              <div
                key={cat.id}
                ref={(el) => { categoryRefs.current[cat.id] = el; }}
                style={{ marginBottom: '3rem', scrollMarginTop: '6rem' }}
              >
                {/* Category header */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  paddingBottom: '0.75rem',
                  borderBottom: cat.id === OYE_ID
                    ? '2px solid rgba(232,185,35,0.5)'
                    : '1px solid rgba(232,185,35,0.2)',
                  marginBottom: '0.5rem',
                  ...(cat.id === OYE_ID ? {
                    background: 'linear-gradient(90deg, rgba(232,185,35,0.08) 0%, transparent 100%)',
                    borderRadius: '2px',
                    padding: '0.75rem',
                  } : {}),
                }}>
                  <span style={{ fontSize: '1.4rem' }}>{cat.emoji}</span>
                  <div>
                    <h3 style={{
                      fontFamily: 'var(--font-baloo)',
                      fontSize: '1.25rem',
                      color: '#E8B923',
                      lineHeight: 1,
                    }}>
                      {cat.hindiLabel}
                    </h3>
                    {cat.id !== OYE_ID && (
                      <span style={{ fontFamily: 'var(--font-hind)', fontSize: '0.72rem', color: 'rgba(245,237,214,0.35)', letterSpacing: '0.1em' }}>
                        {cat.label}
                      </span>
                    )}
                  </div>

                  {/* Oye Hoye special stamp */}
                  {cat.id === OYE_ID && (
                    <div style={{
                      marginLeft: 'auto',
                      transform: 'rotate(-3deg)',
                      border: '2px solid #E8B923',
                      padding: '2px 10px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                    }}>
                      <span style={{ fontFamily: 'var(--font-hind)', fontSize: '0.6rem', color: 'rgba(245,237,214,0.5)', letterSpacing: '0.15em' }}>ALL AT</span>
                      <span style={{ fontFamily: 'var(--font-teko)', fontSize: '1.6rem', color: '#C0392B', lineHeight: 1 }}>₹139</span>
                    </div>
                  )}
                </div>

                {/* Items */}
                {cat.items.map((item) => (
                  <MenuCard key={item.name} item={item} />
                ))}
              </div>
            ))}

            {/* Notice banner — dhaba chit style */}
            <motion.div
              initial={{ opacity: 0, rotate: -1 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              style={{
                background: '#F5EDD6',
                color: '#5A2E0C',
                padding: '1.25rem 1.5rem',
                borderRadius: '2px',
                position: 'relative',
                transform: 'rotate(-0.5deg)',
                marginTop: '2rem',
                boxShadow: '3px 4px 20px rgba(0,0,0,0.4)',
              }}
            >
              {/* Red pushpin */}
              <div style={{
                position: 'absolute',
                top: -10,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 18,
                height: 18,
                borderRadius: '50%',
                background: '#C0392B',
                border: '2px solid #8B1A1A',
                boxShadow: '0 2px 6px rgba(0,0,0,0.4)',
              }} />
              <h4 style={{
                fontFamily: 'var(--font-modak)',
                fontSize: '1rem',
                color: '#5A2E0C',
                marginBottom: '0.5rem',
                textAlign: 'center',
              }}>
                Dhaba Ke Niyam 📋
              </h4>
              <ul style={{ fontFamily: 'var(--font-modak)', fontSize: '0.8rem', lineHeight: 2, listStyle: 'none' }}>
                <li>• Allow us minimum 15 mins to serve your order</li>
                <li>• All preparation is made in Desi Ghee and Refined Oil</li>
                <li>• We do not use any Food Colour or Preservatives</li>
                <li>• Your feedback is valuable for us 🙏</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
