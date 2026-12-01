import { type ReactNode, useId } from "react";

/**
 * A menu shows a short list of actions, anchored to the control that opened it.
 */
export function Menu({
  label,
  open = false,
  children,
}: {
  /** The accessible name for the list of actions. */
  label: string;
  /** Whether the menu is showing. */
  open?: boolean;
  /** The menu's items. */
  children: ReactNode;
}) {
  const id = useId();
  return (
    <div className="menu" id={id}>
      {open ? (
        <ul className="menu__list" role="menu" aria-label={label}>
          {children}
        </ul>
      ) : null}
    </div>
  );
}
