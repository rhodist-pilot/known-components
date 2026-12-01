import { forwardRef } from "react";
import styles from "./Button.module.css";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** The visual weight of the button. */
  tone?: "primary" | "quiet";
}

/**
 * A button, so that Dialog has a sibling in its own package to be built on.
 *
 * Deliberately plain: this fixture exists to pin composition edges, and a
 * second component with its own findings would make the Dialog's image harder
 * to read for no gain.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { tone = "primary", className, children, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      className={[styles.button, tone === "quiet" ? styles.quiet : "", className]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {children}
    </button>
  );
});
