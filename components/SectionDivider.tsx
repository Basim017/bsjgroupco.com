const TILE_WIDTH = 48;
const TILE_COUNT = 20;

/**
 * A restrained, hand-drawn geometric motif (arch + diamond lattice, evoking
 * Omani mashrabiya screens) used as a section divider in place of stock
 * photography or generic iconography.
 */
export function SectionDivider({
  tone = "sand",
  className = "",
}: {
  tone?: "sand" | "ink";
  className?: string;
}) {
  const stroke = tone === "sand" ? "#C49E4C" : "#8696B8";

  return (
    <div className={`overflow-hidden ${className}`} aria-hidden="true">
      <svg
        viewBox={`0 0 ${TILE_WIDTH * TILE_COUNT} 32`}
        className="h-8 w-full"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
      >
        {Array.from({ length: TILE_COUNT }).map((_, i) => {
          const x = i * TILE_WIDTH;
          return (
            <g key={i} stroke={stroke} strokeWidth="1">
              <path
                d={`M${x} 32 L${x + 12} 8 L${x + 24} 32`}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={`M${x + 24} 32 L${x + 36} 8 L${x + 48} 32`}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx={x + 12} cy={20} r="1.4" fill={stroke} stroke="none" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
