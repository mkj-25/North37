interface VegBadgeProps {
  size?: 'sm' | 'md';
  isJain?: boolean;
  className?: string;
}

export default function VegBadge({ size = 'sm', isJain = false, className = '' }: VegBadgeProps) {
  const dim = size === 'sm' ? 14 : 18;
  const innerDim = size === 'sm' ? 7 : 9;

  return (
    <span className={`inline-flex items-center gap-1 shrink-0 ${className}`}>
      {/* Standard Indian veg symbol: green circle in green square border */}
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: dim,
          height: dim,
          border: '1.5px solid #22c55e',
          borderRadius: '2px',
          flexShrink: 0,
        }}
      >
        <span
          style={{
            width: innerDim,
            height: innerDim,
            borderRadius: '50%',
            backgroundColor: '#22c55e',
            display: 'block',
          }}
        />
      </span>

      {isJain && (
        <span
          style={{
            fontFamily: 'var(--font-hind)',
            fontSize: size === 'sm' ? '0.6rem' : '0.7rem',
            fontWeight: 700,
            color: '#E8B923',
            background: 'rgba(232,185,35,0.12)',
            border: '1px solid rgba(232,185,35,0.4)',
            borderRadius: '2px',
            padding: '0 4px',
            lineHeight: '1.4',
            letterSpacing: '0.04em',
          }}
        >
          J
        </span>
      )}
    </span>
  );
}
