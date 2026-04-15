/*
 * ============================================================
 * MiniBarChart — Pure CSS bar chart for case study metrics
 * src/components/ui/MiniBarChart.tsx
 * ============================================================
 * Renders a row of 8 small bars whose heights represent data
 * values. The "active" bars are highlighted in gold.
 *
 * This is a pure CSS visual — no chart library needed.
 * Used inside the metric cards in the SEO Case Studies section.
 *
 * PROPS:
 *   data       — array of numbers (0–100), each = bar height %
 *   isPositive — if true, last bars are gold (upward trend)
 *                if false, first bars are gold (downward trend)
 *
 * USAGE:
 *   <MiniBarChart data={[12, 18, 22, 28, 75, 92, 100]} isPositive />
 * ============================================================
 */

interface MiniBarChartProps {
  /** Array of numbers 0–100 representing each bar's height percentage */
  data:        number[];
  /** True = trend going up (last 3 bars gold), false = trend going down */
  isPositive?: boolean;
}

export default function MiniBarChart({ data, isPositive = true }: MiniBarChartProps) {
  if (!data || data.length === 0) return null;

  /*
   * Determine which bars should be "active" (gold-coloured).
   * For a positive trend: last 3 bars are gold (values grew to peak).
   * For a negative trend: first 3 bars are gold (was high, now reduced).
   */
  const activeThreshold = isPositive
    ? data.length - 3  // highlight last 3 bars
    : 2;               // highlight first 3 bars

  return (
    <div
      className="mini-bars"
      aria-hidden="true" /* purely decorative — screen readers skip this */
      title={`Trend data: ${data.join(", ")}`}
    >
      {data.map((height, i) => {
        const isActive = isPositive ? i >= activeThreshold : i <= activeThreshold;

        return (
          <div
            key={i}
            className={`mini-bar ${isActive ? "active" : ""}`}
            style={{ height: `${height}%` }}
          />
        );
      })}
    </div>
  );
}
