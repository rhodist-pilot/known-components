import type { Shape } from "type-shapes";
import { formatPercent } from "tiny-format";

export interface GaugeProps {
  /** The share of the whole, from 0 to 1. */
  value: number;
  /** What the gauge measures. */
  label: string;
  /** How the gauge is drawn. */
  shape?: Shape;
}

/**
 * A share of a whole, shown as a percentage. Imports one of `tiny-format`'s
 * two formatters, so only that one file is delivered with it, and only a type
 * from `type-shapes`, which delivers nothing.
 */
export function Gauge({ value, label, shape = "bar" }: GaugeProps) {
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={1}
      aria-valuenow={value}
      data-shape={shape}
    >
      {formatPercent(value)}
    </div>
  );
}
