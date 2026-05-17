'use client';

import SectionTitle from '@/components/ui/SectionTitle';
import FoodCard from '@/components/ui/FoodCard';

const specialities = [
  {
    emoji: '🫓',
    title: 'Kulcha Specials',
    description: 'Amritsari Tandoori Kulche served hot with Chole, Raita & Salad',
  },
  {
    emoji: '🥙',
    title: 'P Se Parathe',
    description: 'P se Parathe — 12+ varieties, Ghee roasted to golden perfection',
  },
  {
    emoji: '🥘',
    title: 'Kadhai Sabziyaan',
    description: 'Rich North Indian gravies, slow-cooked in heavy iron kadhai',
  },
  {
    emoji: '🍛',
    title: 'Thali Feasts',
    description: 'North 37 Special Thali — a complete meal, complete experience',
  },
  {
    emoji: '🍚',
    title: 'Chawal & Pulao',
    description: 'Jeera Rice to Veg Paneer Tikka Biryani — the grain of Punjab',
  },
  {
    emoji: '🥤',
    title: 'ठंड Rakh',
    description: 'Lassi, Chaas, Cold Coffee — the highway way, served ice cold',
  },
];

export default function Specialities() {
  return (
    <section
      id="specialities"
      style={{ background: '#0E0C09', position: 'relative', overflow: 'hidden' }}
    >
      {/* Subtle radial bg glow */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)',
        width: '80vw', height: '80vw',
        borderRadius: '50%',
        background: 'radial-gradient(ellipse at center, rgba(232,185,35,0.04) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
        <div className="mb-12 text-center">
          <SectionTitle
            hindiLabel="हमारी खासियत"
            title="Our Specialities"
            subtitle="Highway flavours, handcrafted with love"
          />
        </div>

        {/* Desktop 3×2 grid | Mobile horizontal scroll */}
        <div className="hidden md:grid grid-cols-3 gap-5">
          {specialities.map((item, i) => (
            <FoodCard key={item.title} {...item} index={i} />
          ))}
        </div>

        {/* Mobile horizontal scroll */}
        <div
          className="flex md:hidden gap-4 overflow-x-auto pb-4 scroll-hidden"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {specialities.map((item, i) => (
            <div
              key={item.title}
              style={{ minWidth: 260, scrollSnapAlign: 'start' }}
            >
              <FoodCard {...item} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
