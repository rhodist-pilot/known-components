import { forwardRef } from "react";
import type { ElementType } from "react";

/**
 * A component that renders as whichever element its `as` prop names.
 *
 * Typed apart from `forwardRef` because `forwardRef`'s own types cannot carry a
 * generic element type through, which is the reason a design system ends up
 * with a helper of its own here rather than calling React's directly.
 */
export interface PolymorphicComponent<Props, Default extends ElementType> {
  <As extends ElementType = Default>(
    props: Props & { as?: As } & Omit<React.ComponentPropsWithRef<As>, keyof Props | "as">,
  ): React.ReactElement | null;
  displayName?: string | undefined;
}

/**
 * `forwardRef`, with the polymorphic type preserved.
 *
 * The implementation is React's; only the signature differs. Every design
 * system that supports an `as` prop grows one of these, under its own name.
 */
export function forwardRefAs<Props, Default extends ElementType>(
  render: (props: Props & { as?: ElementType }, ref: React.Ref<never>) => React.ReactElement | null,
): PolymorphicComponent<Props, Default> {
  return forwardRef(render as never) as unknown as PolymorphicComponent<Props, Default>;
}
