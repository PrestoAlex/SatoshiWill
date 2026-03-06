import { useState } from 'react';

export default function DonutChart({ beneficiaries, btcTotal = 0, size = 160 }) {
  const [hovered, setHovered] = useState(null);

  const R   = size * 0.38;
  const cx  = size / 2;
  const cy  = size / 2;
  const circumference = 2 * Math.PI * R;
  const strokeWidth   = size * 0.13;

  const segments = beneficiaries.map((b, i) => ({
    ...b,
    index:  i,
    value:  b.sharePct,
    color:  b.color || ['#C9A84C', '#E8CC72', '#9A7A30', '#a88530', '#6e5020'][i % 5],
  }));

  let accumulated = 0;
  const arcs = segments.map((seg) => {
    const segLen  = (seg.value / 100) * circumference;
    const dashArr = `${segLen - 2} ${circumference - segLen + 2}`;
    const dashOff = -(accumulated / 100) * circumference;
    accumulated += seg.value;
    return { ...seg, dashArr, dashOff };
  });

  const active = hovered !== null ? arcs[hovered] : null;

  return (
    <div className="flex flex-col items-center gap-4">
      {/* SVG donut */}
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          style={{ overflow: 'visible' }}
        >
          {/* Background track */}
          <circle
            cx={cx} cy={cy} r={R}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth={strokeWidth}
          />

          {/* Segments */}
          {arcs.map((arc, i) => (
            <circle
              key={i}
              cx={cx} cy={cy} r={R}
              fill="none"
              stroke={arc.color}
              strokeWidth={hovered === i ? strokeWidth + 4 : strokeWidth}
              strokeDasharray={arc.dashArr}
              strokeDashoffset={arc.dashOff}
              strokeLinecap="butt"
              style={{
                transform:       `rotate(-90deg)`,
                transformOrigin: `${cx}px ${cy}px`,
                transition:      'stroke-width 0.2s ease, opacity 0.2s ease',
                opacity:         hovered !== null && hovered !== i ? 0.4 : 1,
                cursor:          'pointer',
                filter:          hovered === i ? `drop-shadow(0 0 8px ${arc.color}80)` : 'none',
              }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            />
          ))}

          {/* Center text */}
          {active ? (
            <>
              <text
                x={cx} y={cy - 8}
                textAnchor="middle"
                dominantBaseline="middle"
                style={{ fill: active.color, fontSize: size * 0.11, fontWeight: 700, fontFamily: 'Playfair Display, serif' }}
              >
                {active.value}%
              </text>
              <text
                x={cx} y={cy + 10}
                textAnchor="middle"
                dominantBaseline="middle"
                style={{ fill: '#8A8478', fontSize: size * 0.075, fontFamily: 'Inter, sans-serif' }}
              >
                {active.name || `#${active.index + 1}`}
              </text>
            </>
          ) : (
            <>
              <text
                x={cx} y={cy - 8}
                textAnchor="middle"
                dominantBaseline="middle"
                style={{ fill: '#C9A84C', fontSize: size * 0.13, fontWeight: 700, fontFamily: 'Playfair Display, serif' }}
              >
                {btcTotal > 0 ? `${btcTotal}` : segments.length}
              </text>
              <text
                x={cx} y={cy + 10}
                textAnchor="middle"
                dominantBaseline="middle"
                style={{ fill: '#5A5448', fontSize: size * 0.07, fontFamily: 'Inter, sans-serif' }}
              >
                {btcTotal > 0 ? '₿ locked' : 'heirs'}
              </text>
            </>
          )}
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-col gap-2 w-full">
        {arcs.map((arc, i) => {
          const benBtc = btcTotal > 0 ? ((arc.value / 100) * btcTotal).toFixed(4) : null;
          return (
            <button
              key={i}
              className="flex items-center justify-between px-3 py-2 rounded-lg w-full text-left transition-all"
              style={{
                background:  hovered === i ? `${arc.color}12` : 'rgba(255,255,255,0.02)',
                border:      hovered === i ? `1px solid ${arc.color}40` : '1px solid rgba(255,255,255,0.04)',
                cursor:      'pointer',
              }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ background: arc.color }}
                />
                <span className="text-sm font-medium" style={{ color: '#C0B8A8' }}>
                  {arc.name || `Beneficiary ${i + 1}`}
                </span>
              </div>
              <div className="text-right">
                <span className="text-sm font-semibold" style={{ color: arc.color }}>
                  {arc.value}%
                </span>
                {benBtc && (
                  <span className="text-xs ml-2" style={{ color: '#5A5448' }}>
                    {benBtc} ₿
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
