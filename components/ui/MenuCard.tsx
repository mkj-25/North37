import VegBadge from './VegBadge';
import type { MenuItem } from '@/lib/menuData';

interface MenuCardProps {
  item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
  return (
    <div className="flex items-start justify-between py-3 border-b border-white/[0.06] group hover:bg-white/[0.02] transition-colors px-1">
      {/* Left */}
      <div className="flex items-start gap-3 flex-1 min-w-0">
        <VegBadge isJain={item.isJain} className="mt-[3px]" />
        <div className="min-w-0">
          <p
            className="text-cream text-sm leading-snug"
            style={{ fontFamily: 'var(--font-hind)' }}
          >
            {item.name}
          </p>
          {item.description && (
            <p
              className="text-cream/40 text-xs mt-0.5 leading-relaxed"
              style={{ fontFamily: 'var(--font-hind)', fontStyle: 'italic' }}
            >
              {item.description}
            </p>
          )}
        </div>
      </div>

      {/* Price */}
      <span
        className="font-teko text-lg text-mustard ml-4 shrink-0 leading-none pt-0.5"
        style={{ fontFamily: 'var(--font-teko)' }}
      >
        ₹{item.price}
      </span>
    </div>
  );
}
