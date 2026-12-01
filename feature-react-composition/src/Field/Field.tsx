import { forwardRef } from "react";
import * as Primitive from "@acme/primitive";
import * as Layout from "@acme/layout";

export interface FieldProps {
  /** The label shown above the control. */
  label: string;
  children?: React.ReactNode;
}

/**
 * A labelled field, written against a polymorphic primitive.
 *
 * This is the shape radix, and everything built like radix, is made of: the
 * markup is `<Namespace.element>` rather than `<element>`, so the DOM element
 * is the last segment of a dotted name whose first character is a capital.
 *
 * Both halves of the rule are here on purpose, because only one of them is
 * readable:
 *
 * - `Primitive.label` and `Primitive.div` end in something the web vocabulary
 *   knows, so the role is read from that segment — `text` and `container`.
 *   Before, the capital letter claimed the whole token and every one of these
 *   came back `unknown`.
 * - `Layout.Stack` does not. `Stack` is somebody's component, so the role stays
 *   `unknown` and the node says nothing more than that. This is what stops the
 *   rule from being a guess: the test is membership of *this platform's*
 *   vocabulary, never the shape of the name.
 *
 * All three are still composition edges, and all three are still recorded as
 * such — `<Primitive.div>` is genuinely both a component this one is built on
 * and a div it renders.
 */
export const Field = forwardRef<HTMLDivElement, FieldProps>(function Field(
  { label, children },
  ref,
) {
  return (
    <Primitive.div ref={ref}>
      <Primitive.label>{label}</Primitive.label>
      <Layout.Stack>{children}</Layout.Stack>
    </Primitive.div>
  );
});
