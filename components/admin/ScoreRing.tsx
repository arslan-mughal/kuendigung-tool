import { scoreTone } from "@/components/admin/ui";

/** Circular 0–100 score indicator. */
export default function ScoreRing({
  score,
  size = 64,
  stroke = 6,
  showLabel = true,
}: {
  score: number;
  size?: number;
  stroke?: number;
  showLabel?: boolean;
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, score));
  const tone = scoreTone(clamped);

  return (
    <div
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
      role="img"
      aria-label={`SEO-Score ${clamped} von 100`}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" strokeWidth={stroke} className="stroke-ink-100" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - clamped / 100)}
          className={`transition-all duration-500 ${
            clamped >= 80 ? "stroke-accent-600" : clamped >= 55 ? "stroke-amber-500" : "stroke-red-500"
          }`}
        />
      </svg>
      {showLabel ? (
        <span className={`absolute text-sm font-bold tabular-nums ${tone.text}`} style={{ fontSize: Math.round(size * 0.28) }}>
          {clamped}
        </span>
      ) : null}
    </div>
  );
}
