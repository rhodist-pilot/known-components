import type { ReactNode } from "react";

export interface ToastProps {
  /** What the toast says. */
  children?: ReactNode;
  /** How long the toast stays, in milliseconds. */
  duration?: number;
  /** Called once the toast has gone. */
  onDone?: () => void;
}

/**
 * A toast confirms something that already happened and then gets out of the
 * way.
 *
 * It is here so that one package holds two components documented in one file,
 * which is what the section-scoped attribution this fixture is written for has
 * to tell apart.
 */
export function Toast({ children, duration = 4000, onDone }: ToastProps) {
  return (
    <div className="acme-toast" role="status" data-duration={duration} onAnimationEnd={onDone}>
      {children}
    </div>
  );
}
