import type { ReactNode } from "react";

export interface TagProps {
  /** Text the tag displays. */
  children?: ReactNode;
  /** Called when the reader removes the tag; without it the tag cannot be removed. */
  onRemove?: () => void;
}

/**
 * A short label for an item, which the reader may be able to remove.
 *
 * Its demos sit in `demo/` beside it, the way Ant Design, Naive UI and
 * NG-ZORRO keep theirs. Each renders something, and none is imported by the
 * package's entry, so none is a component this package ships.
 */
export function Tag({ children, onRemove }: TagProps) {
  return (
    <span className="acme-tag">
      {children}
      {onRemove === undefined ? null : (
        <button type="button" aria-label="Remove" onClick={onRemove}>
          ×
        </button>
      )}
    </span>
  );
}
