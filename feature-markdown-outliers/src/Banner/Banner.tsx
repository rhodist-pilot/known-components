import type { ReactNode } from "react";

export type BannerTone = "info" | "success" | "warning";

export interface BannerProps {
  /** What the banner says. */
  children?: ReactNode;
  /** Which meaning the banner carries, which decides its colour. */
  tone?: BannerTone;
  /** Shows a spinner and softens the tone while something is in flight. */
  loading?: boolean;
  /** Gives the banner a dismiss control. */
  dismissible?: boolean;
  /** Called when the reader dismisses the banner. */
  onDismiss?: () => void;
}

/**
 * A banner announces something about the page it sits at the top of.
 *
 * It is a region rather than an alert: it is there when the page arrives, so a
 * screen reader reaches it by navigating rather than by being interrupted.
 */
export function Banner({
  children,
  tone = "info",
  loading = false,
  dismissible = false,
  onDismiss,
}: BannerProps) {
  const classes = ["acme-banner", `acme-banner--${tone}`, loading ? "acme-banner--busy" : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} role="region" aria-busy={loading}>
      <span className="acme-banner__text">{children}</span>
      {dismissible ? (
        <button
          type="button"
          className="acme-banner__dismiss"
          aria-label="Dismiss"
          onClick={onDismiss}
        >
          &times;
        </button>
      ) : null}
    </div>
  );
}
