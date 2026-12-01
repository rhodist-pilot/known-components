import type { ReactNode } from "react";

export type ChipTone = "neutral" | "info" | "danger";

export interface ChipProps {
  /** Text the chip displays. */
  children?: ReactNode;
  /** Which meaning the chip carries, which decides its colour. */
  tone?: ChipTone;
  /** Called when the reader dismisses the chip. */
  onDismiss?: () => void;
  /** Extra class names, merged after the component's own. */
  className?: string;
}

/**
 * A chip the reader can remove, carrying a value they chose.
 *
 * Nothing about the component is what this fixture is for — it exists to give
 * the peer dependency manifest beside it something to belong to. See the README
 * for which peers are installed and which are not.
 */
export function Chip({ children, tone = "neutral", onDismiss, className }: ChipProps) {
  const classes = ["acme-chip", `acme-chip--${tone}`, className].filter(Boolean).join(" ");

  return (
    <span className={classes}>
      <span className="acme-chip__label">{children}</span>
      {onDismiss ? (
        <button
          type="button"
          className="acme-chip__dismiss"
          aria-label="Remove"
          onClick={onDismiss}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") onDismiss();
          }}
        >
          ×
        </button>
      ) : null}
    </span>
  );
}
