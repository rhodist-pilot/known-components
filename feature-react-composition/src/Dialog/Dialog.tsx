import { forwardRef } from "react";
import { Button } from "../Button/Button.js";
import { Portal } from "@acme/overlay";
import styles from "./Dialog.module.css";

export interface DialogProps {
  /** The dialog's accessible name, rendered as its heading. */
  title: string;
  /** Whether the dialog is on screen. */
  open?: boolean;
  /** Called when the reader dismisses the dialog. */
  onDismiss?: () => void;
  /** The element the dialog renders as, for consumers that need a form. */
  as?: React.ElementType;
  children?: React.ReactNode;
}

/**
 * A modal dialog, built out of three other components on purpose.
 *
 * Each one is a different way a name reaches the markup, and every one of them
 * is ordinary in a real design system:
 *
 * - `Button` is imported from a sibling module in this same package.
 * - `Portal` is imported from another package the organisation installed.
 * - `DialogHeading` is declared at the bottom of this very file.
 * - `Component` is the polymorphic `as` prop, destructured under a capital,
 *   and is **not** a component this dialog is built on — it is a value the
 *   consumer passes in. Reading a capital letter as a composition edge
 *   reported every design-system component as being built on something called
 *   `Component`, which is a fact about nothing.
 */
export const Dialog = forwardRef<HTMLElement, DialogProps>(function Dialog(
  { title, open = false, onDismiss, as: Component = "section", children },
  ref,
) {
  if (!open) return null;

  return (
    <Portal>
      <Component ref={ref} className={styles.dialog} role="dialog" aria-modal="true">
        <DialogHeading>{title}</DialogHeading>
        <div className={styles.body}>{children}</div>
        <Button tone="quiet" onClick={onDismiss}>
          Close
        </Button>
      </Component>
    </Portal>
  );
});

/** The dialog's own heading, declared here because nothing else renders it. */
function DialogHeading({ children }: { children: React.ReactNode }) {
  return <h2 className={styles.heading}>{children}</h2>;
}
