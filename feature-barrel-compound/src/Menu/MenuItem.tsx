import type { ReactNode } from "react";

/** One action inside a Menu. */
export function MenuItem({
  disabled = false,
  onSelect,
  children,
}: {
  /** Whether the action can be chosen. */
  disabled?: boolean;
  /** Called when the reader chooses this action. */
  onSelect?: () => void;
  /** The action's label. */
  children: ReactNode;
}) {
  return (
    <li
      className="menu__item"
      role="menuitem"
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      onClick={disabled ? undefined : onSelect}
    >
      {children}
    </li>
  );
}

/** The shape a consumer implements to describe an action. */
export interface MenuItemDescriptor {
  label: string;
  disabled?: boolean;
}
