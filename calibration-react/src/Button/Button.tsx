import { forwardRef, useCallback, useState } from "react";
import styles from "./Button.module.css";

export interface ButtonProps {
  /** Button content. */
  children: React.ReactNode;
  /** Rendered before the label. */
  icon?: React.ReactNode;
  /** Visual emphasis of the button. */
  variant?: "primary" | "secondary" | "ghost";
  /** Prevents interaction and dims the button. */
  disabled?: boolean;
  /** Shows a pending indicator and blocks further activation. */
  loading?: boolean;
  /** Accessible name, when the button has no visible text of its own. */
  label?: string;
  /** Fires when the button is activated by pointer or keyboard. */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

/**
 * A button triggers an action or event. Use it for operations the user performs
 * in place, such as submitting a form, opening a dialog, or confirming a
 * destructive action. For navigation between pages, use a Link instead so the
 * browser's own affordances continue to work.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    children,
    icon,
    variant = "primary",
    disabled = false,
    loading = false,
    label = "",
    onClick,
    ...rest
  },
  ref,
) {
  const [pressed, setPressed] = useState(false);

  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled || loading) return;
      setPressed(true);
      onClick?.(event);
    },
    [disabled, loading, onClick],
  );

  const handleKeyDown = useCallback((event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " ") setPressed(true);
  }, []);

  return (
    <button
      ref={ref}
      type="button"
      className={[
        styles.button,
        variant === "secondary" && styles.secondary,
        variant === "ghost" && styles.ghost,
      ]
        .filter(Boolean)
        .join(" ")}
      disabled={disabled || loading}
      aria-busy={loading}
      aria-label={label || undefined}
      aria-pressed={pressed}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      {loading ? <span className={styles.spinner} aria-hidden="true" /> : null}
      {icon}
      {children}
    </button>
  );
});
