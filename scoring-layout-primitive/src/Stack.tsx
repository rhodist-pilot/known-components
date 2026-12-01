import { forwardRef } from "react";
import styles from "./stack.module.css";

export interface StackProps {
  /** Elements stacked along the primary axis. */
  children: React.ReactNode;
  /** Cross-axis alignment of the stacked children. */
  align?: "start" | "center" | "end" | "stretch";
  /** Additional class names applied to the root element. */
  className?: string;
  /** Element or component to render as. */
  as?: React.ElementType;
}

/**
 * Stack arranges its children in a single column with consistent spacing
 * between them. Use it wherever vertical rhythm matters and the spacing should
 * come from tokens rather than from margins declared on the children
 * themselves.
 */
export const Stack = forwardRef<HTMLDivElement, StackProps>(function Stack(
  { children, align = "stretch", className = "", as: Component = "div", ...rest },
  ref,
) {
  const classes = [styles.stack, align === "center" ? styles.center : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <Component ref={ref} className={classes} {...rest}>
      {children}
    </Component>
  );
});
