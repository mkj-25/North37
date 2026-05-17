export default function DividerPattern({ className = '' }: { className?: string }) {
  const diamonds = Array.from({ length: 24 });
  return (
    <div className={`flex items-center w-full py-1 overflow-hidden ${className}`}>
      <div className="flex-1 h-px bg-mustard/20" />
      <div className="flex items-center px-3 gap-3">
        {diamonds.map((_, i) => (
          <svg key={i} width="8" height="8" viewBox="0 0 8 8" fill="none" className="shrink-0">
            <rect
              x="4"
              y="0"
              width="5.657"
              height="5.657"
              transform="rotate(45 4 0)"
              fill="none"
              stroke="#E8B923"
              strokeWidth="0.8"
              strokeOpacity="0.3"
            />
          </svg>
        ))}
      </div>
      <div className="flex-1 h-px bg-mustard/20" />
    </div>
  );
}
