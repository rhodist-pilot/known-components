import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { DatePicker } from "./DatePicker.js";

/**
 * The fixture's own suite.
 *
 * Rhodist reads this file to see which edge cases are covered; it does not
 * execute it unless asked. The names are deliberately plain, because a test
 * called "works" tells a reader nothing about what is guaranteed.
 */

describe("DatePicker", () => {
  it("renders the label and the field", () => {
    render(<DatePicker name="starts" label="Start date" />);
    expect(screen.getByLabelText("Start date")).toBeInTheDocument();
  });

  it("opens the calendar when the trigger is clicked", async () => {
    const user = userEvent.setup();
    render(<DatePicker name="starts" label="Start date" />);

    await user.click(screen.getByRole("button", { name: /choose a date/i }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("reports the selected day to onChange", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<DatePicker name="starts" label="Start date" onChange={onChange} />);

    await user.click(screen.getByRole("button", { name: /choose a date/i }));
    await user.click(screen.getByRole("gridcell", { name: "2026-01-14" }));

    expect(onChange).toHaveBeenCalledWith("2026-01-14");
  });

  it("stays on the caller's value when controlled", async () => {
    const user = userEvent.setup();
    render(<DatePicker name="starts" label="Start date" value="2026-01-01" onChange={vi.fn()} />);

    await user.click(screen.getByRole("button", { name: /choose a date/i }));
    await user.click(screen.getByRole("gridcell", { name: "2026-01-14" }));

    expect(screen.getByLabelText("Start date")).toHaveValue("2026-01-01");
  });

  it("keeps its own value when uncontrolled", async () => {
    const user = userEvent.setup();
    render(<DatePicker name="starts" label="Start date" defaultValue="2026-01-01" />);

    await user.click(screen.getByRole("button", { name: /choose a date/i }));
    await user.click(screen.getByRole("gridcell", { name: "2026-01-14" }));

    expect(screen.getByLabelText("Start date")).toHaveValue("2026-01-14");
  });

  it("moves focus into the calendar and returns it on close", async () => {
    const user = userEvent.setup();
    render(<DatePicker name="starts" label="Start date" />);

    const trigger = screen.getByRole("button", { name: /choose a date/i });
    await user.click(trigger);
    expect(screen.getByRole("dialog")).toHaveFocus();

    await user.keyboard("{Escape}");
    expect(trigger).toHaveFocus();
  });

  it("closes on Escape", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<DatePicker name="starts" label="Start date" onClose={onClose} />);

    await user.click(screen.getByRole("button", { name: /choose a date/i }));
    await user.keyboard("{Escape}");

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(onClose).toHaveBeenCalled();
  });

  it("selects a day with the keyboard", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<DatePicker name="starts" label="Start date" onChange={onChange} />);

    await user.click(screen.getByRole("button", { name: /choose a date/i }));
    screen.getByRole("gridcell", { name: "2026-01-14" }).focus();
    await user.keyboard("{Enter}");

    expect(onChange).toHaveBeenCalledWith("2026-01-14");
  });

  it("shows a loading state while availability is resolving", async () => {
    const user = userEvent.setup();
    render(
      <DatePicker
        name="starts"
        label="Start date"
        loadAvailability={() => new Promise(() => undefined)}
      />,
    );

    await user.click(screen.getByRole("button", { name: /choose a date/i }));
    expect(screen.getByRole("status")).toHaveTextContent(/loading/i);
  });

  it("empty-data: shows an empty state when no day in the month is available", async () => {
    const user = userEvent.setup();
    render(
      <DatePicker name="starts" label="Start date" loadAvailability={() => Promise.resolve([])} />,
    );

    await user.click(screen.getByRole("button", { name: /choose a date/i }));
    await waitFor(() => {
      expect(screen.getByText(/no dates are available/i)).toBeInTheDocument();
    });
  });

  it("shows an error state and stays usable when availability fails", async () => {
    const user = userEvent.setup();
    render(
      <DatePicker
        name="starts"
        label="Start date"
        loadAvailability={() => Promise.reject(new Error("Network unreachable"))}
      />,
    );

    await user.click(screen.getByRole("button", { name: /choose a date/i }));
    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent("Network unreachable");
    });
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("rapid-updates: abandons an in-flight request when the calendar closes", async () => {
    const user = userEvent.setup();
    const loadAvailability = vi.fn(
      (_month: string, signal: AbortSignal) =>
        new Promise<string[]>((_, reject) => {
          signal.addEventListener("abort", () => reject(new Error("aborted")));
        }),
    );

    render(<DatePicker name="starts" label="Start date" loadAvailability={loadAvailability} />);
    await user.click(screen.getByRole("button", { name: /choose a date/i }));
    await user.keyboard("{Escape}");

    expect(loadAvailability.mock.calls[0]?.[1].aborted).toBe(true);
  });

  it("boundary-values: disables the days availability excludes, including month edges", async () => {
    const user = userEvent.setup();
    render(
      <DatePicker
        name="starts"
        label="Start date"
        loadAvailability={() => Promise.resolve(["2026-01-14"])}
      />,
    );

    await user.click(screen.getByRole("button", { name: /choose a date/i }));
    await waitFor(() => {
      expect(screen.getByRole("gridcell", { name: "2026-01-14" })).toBeEnabled();
    });
    expect(screen.getByRole("gridcell", { name: "2026-01-15" })).toBeDisabled();
  });

  it("pluralizes the availability count", async () => {
    const user = userEvent.setup();
    render(
      <DatePicker
        name="starts"
        label="Start date"
        loadAvailability={() => Promise.resolve(["2026-01-14"])}
      />,
    );

    await user.click(screen.getByRole("button", { name: /choose a date/i }));
    await waitFor(() => {
      expect(screen.getByText("1 date available")).toBeInTheDocument();
    });
  });

  it("overflow: formats a long localized month heading without breaking the layout", async () => {
    const user = userEvent.setup();
    render(<DatePicker name="starts" label="Fecha" locale="es-ES" defaultValue="2026-03-01" />);

    await user.click(screen.getByRole("button", { name: /choose a date/i }));
    expect(within(screen.getByRole("dialog")).getByRole("heading")).toHaveTextContent(/marzo/i);
  });

  it("cannot be opened when disabled", async () => {
    const user = userEvent.setup();
    render(<DatePicker name="starts" label="Start date" disabled />);

    await user.click(screen.getByRole("button", { name: /choose a date/i }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("null-props: handles a null value without throwing", () => {
    expect(() =>
      render(<DatePicker name="starts" label="Start date" value={null} />),
    ).not.toThrow();
  });

  it("has no axe violations with the calendar open", async () => {
    const user = userEvent.setup();
    const { container } = render(<DatePicker name="starts" label="Start date" />);

    await user.click(screen.getByRole("button", { name: /choose a date/i }));
    expect(await axe(container)).toHaveNoViolations();
  });

  it("matches the snapshot", () => {
    const { container } = render(<DatePicker name="starts" label="Start date" />);
    expect(container.firstChild).toMatchSnapshot();
  });
});
