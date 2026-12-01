import { forwardRef, useCallback, useEffect, useId, useRef, useState } from "react";
import clsx from "clsx";
import styles from "./DatePicker.module.css";

export interface DatePickerProps {
  /** Field name, so the value is submitted with a surrounding form. */
  name: string;
  /** Visible label for the field. Required: a date field without one is unusable. */
  label: string;
  /** Selected date as an ISO day string. Pass with `onChange` to control the field. */
  value?: string | null;
  /** Initial date when the field is left uncontrolled. */
  defaultValue?: string;
  /** Called with the newly selected ISO day string. */
  onChange?: (value: string) => void;
  /** Called when the calendar closes, whether or not a date was chosen. */
  onClose?: () => void;
  /** BCP 47 tag used to format the month heading and the day names. */
  locale?: string;
  /**
   * Resolves which days are selectable in a given month.
   *
   * Optional: without it every day is selectable and no request is made.
   */
  loadAvailability?: (month: string, signal: AbortSignal) => Promise<string[]>;
  /** Prevents opening the calendar and submits nothing. */
  disabled?: boolean;
  /** Extra content placed below the grid — a "today" shortcut, a clear button. */
  children?: React.ReactNode;
  /** Additional class names applied to the root element. */
  className?: string;
}

/** The month `offset` months away from `month`, as `YYYY-MM`. */
function shiftMonth(month: string, offset: number): string {
  const [year, index] = month.split("-").map(Number);
  if (year === undefined || index === undefined) return month;

  const shifted = new Date(Date.UTC(year, index - 1 + offset, 1));
  return `${shifted.getUTCFullYear()}-${String(shifted.getUTCMonth() + 1).padStart(2, "0")}`;
}

/** Days in a month, as ISO day strings. */
function daysInMonth(month: string): string[] {
  const [year, index] = month.split("-").map(Number);
  if (year === undefined || index === undefined) return [];

  const total = new Date(Date.UTC(year, index, 0)).getUTCDate();
  return Array.from({ length: total }, (_, offset) => {
    const day = String(offset + 1).padStart(2, "0");
    return `${month}-${day}`;
  });
}

/**
 * Confine tab order to the open calendar.
 *
 * A dialog that lets focus wander behind it is a dialog a keyboard user cannot
 * escape from, because nothing tells them they have left.
 */
function useFocusTrap(container: React.RefObject<HTMLElement | null>, active: boolean): void {
  useEffect(() => {
    if (!active) return undefined;

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== "Tab") return;

      const focusable = container.current?.querySelectorAll<HTMLElement>(
        "button:not([disabled]), [tabindex]:not([tabindex='-1'])",
      );
      if (focusable === undefined || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (first === undefined || last === undefined) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [container, active]);
}

/**
 * "1 date available" / "5 dates available", in the caller's locale.
 *
 * `Intl.PluralRules` rather than `n === 1`, because the categories a language
 * distinguishes are not the two English happens to have.
 */
function availabilityLabel(count: number, locale: string): string {
  const category = new Intl.PluralRules(locale).select(count);
  return category === "one" ? `${count} date available` : `${count} dates available`;
}

interface Availability {
  /** Selectable days, or null when nothing has been asked. */
  available: string[] | null;
  loading: boolean;
  error: string | null;
}

/**
 * Resolve which days are selectable in the visible month.
 *
 * Kept out of the component body because orchestrating a request and rendering
 * a calendar are two jobs, and a function doing both is one nobody can read.
 *
 * The request is abandoned when the month changes again before it returns, so a
 * slow answer about a month nobody is looking at cannot overwrite a fast one.
 */
function useAvailability(
  load: DatePickerProps["loadAvailability"],
  month: string,
  open: boolean,
): Availability {
  const [available, setAvailable] = useState<string[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (load === undefined || !open) return undefined;

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    const request = async (): Promise<void> => {
      try {
        const days = await load(month, controller.signal);
        if (!controller.signal.aborted) setAvailable(days);
      } catch (cause) {
        // A failed lookup must not take the field with it: the calendar still
        // opens, and says why it cannot say which days are free.
        if (!controller.signal.aborted) {
          setError(cause instanceof Error ? cause.message : "Availability could not be loaded.");
          setAvailable([]);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    void request();
    return () => controller.abort();
  }, [load, month, open]);

  return { available, loading, error };
}

/**
 * Move focus into a dialog when it opens and back out when it closes.
 *
 * Returning focus matters more than taking it. Focus left on an element that no
 * longer exists lands back at the top of the document, and a keyboard user has
 * to walk the whole page again to get where they were.
 */
function useFocusReturn(dialog: React.RefObject<HTMLElement | null>, open: boolean): void {
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    if (open) {
      opener.current = document.activeElement;
      dialog.current?.focus();
      return undefined;
    }

    const previous = opener.current;
    if (previous instanceof HTMLElement) previous.focus();
    return undefined;
  }, [dialog, open]);
}

/**
 * DatePicker lets someone choose a single day, either by typing it or by
 * opening a calendar. Use it wherever a date is a discrete choice rather than
 * free text, and pass `loadAvailability` when only some days can be picked —
 * a booking window, a delivery slot, a schedule with blackout dates.
 *
 * Works controlled or uncontrolled, and submits with a surrounding form.
 */
export const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(function DatePicker(
  {
    name,
    label,
    value,
    defaultValue = "",
    onChange,
    onClose,
    locale = "en-GB",
    loadAvailability,
    disabled = false,
    children = null,
    className = "",
    ...rest
  },
  ref,
) {
  const labelId = useId();
  const dialogId = useId();

  const [internalValue, setInternalValue] = useState(defaultValue);
  const selected = value ?? internalValue;

  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(() => (selected || "2026-01-01").slice(0, 7));

  const { available, loading, error } = useAvailability(loadAvailability, month, open);

  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef, open);
  useFocusReturn(dialogRef, open);

  const close = useCallback((): void => {
    setOpen(false);
    onClose?.();
  }, [onClose]);

  const select = useCallback(
    (day: string): void => {
      if (value === undefined) setInternalValue(day);
      onChange?.(day);
      close();
    },
    [close, onChange, value],
  );

  const monthFormatter = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" });
  const dayFormatter = new Intl.DateTimeFormat(locale, { day: "numeric" });

  const days = daysInMonth(month);
  const selectable = available === null ? days : days.filter((day) => available.includes(day));
  const isSelectable = (day: string): boolean => available === null || available.includes(day);

  return (
    <div className={clsx(styles.root, className)} {...rest}>
      <label className={styles.label} htmlFor={dialogId} id={labelId}>
        {label}
      </label>

      <input
        ref={ref}
        className={styles.input}
        id={dialogId}
        name={name}
        type="date"
        value={selected}
        disabled={disabled}
        aria-describedby={open ? undefined : labelId}
        onChange={(event) => select(event.target.value)}
      />

      <button
        className={styles.trigger}
        type="button"
        disabled={disabled}
        aria-label={`Choose a date for ${label}`}
        aria-expanded={open}
        aria-controls={dialogId}
        onClick={() => setOpen(!open)}
      >
        <span aria-hidden="true">📅</span>
      </button>

      {open && (
        <div
          ref={dialogRef}
          className={styles.dialog}
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelId}
          tabIndex={-1}
          onKeyDown={(event) => {
            if (event.key === "Escape") close();
          }}
        >
          <div className={styles.header}>
            <div className={styles.nav}>
              <button
                className={styles.step}
                type="button"
                aria-label="Previous month"
                onClick={() => setMonth(shiftMonth(month, -1))}
              >
                <span aria-hidden="true">‹</span>
              </button>
              <button
                className={styles.step}
                type="button"
                aria-label="Next month"
                onClick={() => setMonth(shiftMonth(month, 1))}
              >
                <span aria-hidden="true">›</span>
              </button>
            </div>
            <h2 className={styles.month}>
              {monthFormatter.format(new Date(`${month}-01T00:00:00Z`))}
            </h2>
            <p className={styles.count}>{availabilityLabel(selectable.length, locale)}</p>
          </div>

          {loading && (
            <p className={styles.status} role="status">
              Loading available dates…
            </p>
          )}

          {error !== null && (
            <p className={styles.status} role="alert">
              {error}
            </p>
          )}

          {!loading && error === null && selectable.length === 0 && (
            <p className={styles.status}>No dates are available in this month.</p>
          )}

          <div className={styles.grid} role="grid" aria-labelledby={labelId}>
            {days.map((day) => (
              <button
                key={day}
                className={clsx(styles.day, day === selected && styles.daySelected)}
                type="button"
                role="gridcell"
                disabled={!isSelectable(day)}
                aria-selected={day === selected}
                aria-label={day}
                onClick={() => select(day)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") select(day);
                }}
              >
                {dayFormatter.format(new Date(`${day}T00:00:00Z`))}
              </button>
            ))}
          </div>

          {children}

          <button className={styles.close} type="button" onClick={close}>
            Close
          </button>
        </div>
      )}
    </div>
  );
});

/** The field on its own, for layouts that place the calendar elsewhere. */
DatePicker.Input = function DatePickerInput({
  name,
  value,
  onChange,
}: Pick<DatePickerProps, "name" | "value" | "onChange">) {
  return (
    <input
      className={styles.input}
      name={name}
      type="date"
      value={value ?? ""}
      onChange={(event) => onChange?.(event.target.value)}
    />
  );
};

/** The month heading, for callers building their own calendar chrome. */
DatePicker.Month = function DatePickerMonth({ month, locale = "en-GB" }: MonthProps) {
  const formatter = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" });
  return <h2 className={styles.month}>{formatter.format(new Date(`${month}-01T00:00:00Z`))}</h2>;
};

interface MonthProps {
  /** Month as `YYYY-MM`. */
  month: string;
  /** BCP 47 tag used to format the heading. */
  locale?: string;
}
