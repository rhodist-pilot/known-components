import { forwardRef, useCallback, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import styles from "./Button.module.css";

export interface ButtonProps {
  /** Content rendered inside the button. */
  children: React.ReactNode;
  /** Visual emphasis of the button. */
  variant?: "primary" | "secondary" | "ghost";
  /** Prevents interaction and dims the button. */
  disabled?: boolean;
  /** Shows a pending indicator and blocks further activation. */
  loading?: boolean;
  /** Fires when the button is activated by pointer or keyboard. */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Additional class names applied to the root element. */
  className?: string;
  /** Element or component to render as, for polymorphic usage. */
  as?: React.ElementType;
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
    variant = "primary",
    disabled = false,
    loading = false,
    onClick,
    className = "",
    as: Component = "button",
    ...rest
  },
  ref,
) {
  const [pressed, setPressed] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled || loading) return;
      setPressed(true);
      timerRef.current = setTimeout(() => setPressed(false), 120);
      onClick?.(event);
    },
    [disabled, loading, onClick],
  );

  const handleKeyDown = useCallback((event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.currentTarget.click();
    }
  }, []);

  return (
    <Component
      ref={ref}
      type="button"
      className={clsx(styles.button, variant === "secondary" && styles.secondary, className)}
      disabled={disabled || loading}
      aria-busy={loading}
      aria-pressed={pressed}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      {...rest}
    >
      {loading ? <span aria-hidden="true">…</span> : null}
      <span>{children}</span>
    </Component>
  );
});
