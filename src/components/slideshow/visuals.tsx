import type { VisualType } from "@/data/whyHireMe";

const A = "#76A9FA";
const L = "#2f3742";

export function SlideVisual({ type }: { type: VisualType }) {
  const art: Record<VisualType, React.ReactNode> = {
    orbit: (
      <>
        {[40, 72, 104].map((r) => <circle key={r} cx="120" cy="120" r={r} stroke={L} />)}
        <circle cx="120" cy="120" r="7" fill={A} />
        <circle cx="120" cy="48" r="4" fill={A} />
        <circle cx="210" cy="172" r="4" fill={A} />
      </>
    ),
    layers: (
      <>
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M120 ${40 + i * 38}l90 36-90 36-90-36z`} stroke={i === 1 ? A : L} fill="#14191F" />
        ))}
      </>
    ),
    graph: (
      <>
        <path d="M40 60L120 110L200 50M120 110L70 190M120 110L190 180L70 190M40 60L70 190M200 50L190 180" stroke={L} />
        {[[40, 60], [200, 50], [70, 190], [190, 180]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="9" fill="#14191F" stroke={L} />)}
        <circle cx="120" cy="110" r="14" fill="#14191F" stroke={A} />
      </>
    ),
    wave: (
      <>
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M10 ${70 + i * 26}q55-50 110 0t110 0`} stroke={i === 2 ? A : L} />
        ))}
      </>
    ),
    grid: (
      <>
        {Array.from({ length: 36 }, (_, i) => (
          <circle key={i} cx={45 + (i % 6) * 30} cy={45 + Math.floor(i / 6) * 30} r={i % 7 === 0 ? 6 : 3} fill={i % 7 === 0 ? A : L} />
        ))}
      </>
    ),
  };
  return (
    <svg aria-hidden viewBox="0 0 240 240" fill="none" strokeWidth="1.25" className="mx-auto h-auto w-full max-w-64">
      {art[type]}
    </svg>
  );
}
