import { clamp } from "absent-helper";

export interface MeterProps {
  /** The reading. */
  value: number;
  /** The lowest reading the scale shows. */
  min: number;
  /** The highest reading the scale shows. */
  max: number;
  /** What the meter measures. */
  label: string;
}

/**
 * A reading on a scale. Imports a dependency the package declares and nobody
 * installed, so what it delivers cannot be weighed.
 */
export function Meter({ value, min, max, label }: MeterProps) {
  const reading = clamp(value, min, max);
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={reading}
    >
      {reading}
    </div>
  );
}
