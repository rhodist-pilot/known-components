import type { ReactNode, Ref } from "react";
import { forwardRefAs } from "../polymorphic.js";
import type { PolymorphicComponent } from "../polymorphic.js";

export type BadgeTone = "neutral" | "info" | "success" | "danger";

export interface BadgeProps {
  /** Text the badge displays. */
  children?: ReactNode;
  /** Which meaning the badge carries, which decides its colour. */
  tone?: BadgeTone;
  /** Renders the badge as an outline rather than a filled block. */
  subtle?: boolean;
  /** Extra class names, merged after the component's own. */
  className?: string;
}

export interface BadgeGroupProps {
  /** Accessible name for the set of badges. */
  label: string;
  children?: ReactNode;
}

function BadgeFn({ children, tone = "neutral", subtle = false, className, ...rest }: BadgeProps) {
  const classes = [
    "acme-badge",
    `acme-badge--${tone}`,
    subtle ? "acme-badge--subtle" : null,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes} {...rest}>
      {children}
    </span>
  );
}

function BadgeGroupFn({ label, children }: BadgeGroupProps, ref: Ref<HTMLDivElement>) {
  return (
    <div ref={ref} className="acme-badge-group" role="group" aria-label={label}>
      {children}
    </div>
  );
}

/**
 * The badge, behind the design system's own `forwardRef`.
 *
 * `forwardRefAs` is not React's `forwardRef` and is not called one. An analyzer
 * that recognises components by the name of the function wrapping them sees
 * nothing here.
 */
const BadgeRoot = forwardRefAs<BadgeProps, "span">(BadgeFn);

/** The group, reached through a type assertion rather than a call. */
export const BadgeGroup = forwardRefAs<BadgeGroupProps, "div">(
  BadgeGroupFn,
) as PolymorphicComponent<BadgeGroupProps, "div">;

/**
 * The badge, with its parts attached.
 *
 * `Object.assign` is how a component gains a `Badge.Group` namespace, and it
 * means the exported binding is a call whose component is its first argument
 * rather than the component itself.
 */
export const Badge = Object.assign(BadgeRoot, {
  Group: BadgeGroup,
});
