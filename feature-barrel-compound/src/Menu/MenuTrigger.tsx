import type { ReactNode } from "react";

/** The control that opens a Menu. */
export function MenuTrigger({
  expanded = false,
  onToggle,
  children,
}: {
  /** Whether the menu it controls is showing. */
  expanded?: boolean;
  /** Called when the reader opens or closes the menu. */
  onToggle?: () => void;
  /** The trigger's label. */
  children: ReactNode;
}) {
  return (
    <button type="button" className="menu__trigger" aria-expanded={expanded} onClick={onToggle}>
      {children}
    </button>
  );
}
